// src/components/CampusBulletinModal.tsx - School Utility & Student Notebook Campus Bulletin Modal (Warta Kampus v2.0)
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Sparkles, Smartphone, ChevronLeft, ChevronRight,
  Newspaper, ClipboardList, ExternalLink, Layers, ArrowRight,
  CheckCircle2, TrendingUp, RefreshCw, SlidersHorizontal,
} from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';

export type BulletinTab = 'release' | 'cards' | 'mobile' | 'app';

interface CardPatchNote {
  name: string;
  type: 'BUFF' | 'ADJUST' | 'REWORK';
  param: string;
  before: string;
  after: string;
  reason: string;
}

const CARD_PATCH_NOTES: CardPatchNote[] = [
  {
    name: 'Pomodoro Technique',
    type: 'BUFF',
    param: 'Bonus Pemahaman Materi',
    before: '+14%',
    after: '+15%',
    reason: 'Pembulatan naik agar efisien di mata kuliah SKS tinggi (minimal +1 poin).',
  },
  {
    name: 'Temptation Bundling',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Tinggi (Biasa)',
    reason: 'Lebih mudah didapatkan di awal semester untuk membantu kestabilan mood dan semangat belajar.',
  },
  {
    name: 'The Zeigarnik Effect',
    type: 'BUFF',
    param: 'Lonjakan Pemahaman & Kelangkaan',
    before: '+16 Poin (Langka)',
    after: '+20 Poin (Biasa)',
    reason: 'Mencegah kebuntuan di awal semester saat materi masih di bawah 30 poin, serta lebih sering muncul.',
  },
  {
    name: 'Seinfeld Strategy',
    type: 'ADJUST',
    param: 'Rantai Beruntun & Jaminan Tarik',
    before: 'Ke-1: +8, Ke-2: +18, Ke-3: +24 (Epik)',
    after: '8 + (n × 2) poin beruntun (Langka)',
    reason: 'Formula disederhanakan dan kartu dijamin 100% muncul di tangan jika streak rantai aktif.',
  },
  {
    name: 'The 85% Rule',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Rendah (Epik)',
    reason: 'Dinaikkan ke tier Epik karena potensi kumpul nekat tugas akhir sangat krusial.',
  },
  {
    name: 'Ulysses Pact',
    type: 'BUFF',
    param: 'Pengali Progres Malam',
    before: '2.0x (+100%) (Langka)',
    after: '2.5x (+150%) (Epik)',
    reason: 'Mengimbangi biaya tinggi 6⚡, 4 Stres, dan syarat khusus babak malam.',
  },
  {
    name: 'The 10-Minute Rule',
    type: 'BUFF',
    param: 'Syarat Pemicu & Hadiah',
    before: 'Joy > 5 (+15% / +10%) (Epik)',
    after: 'Joy > 3 (+30 Progres / +25 Pemahaman) (Langka)',
    reason: 'Syarat dipermudah dan efek diubah ke poin flat agar lonjakannya instan terasa.',
  },
  {
    name: 'Eat That Frog!',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Rendah (Epik)',
    reason: 'Disesuaikan ke tier Epik sebagai penyelesai tugas besar di pagi hari.',
  },
  {
    name: 'Prinsip Pareto (80/20)',
    type: 'BUFF',
    param: 'Cap Maksimal Materi Inti',
    before: 'Maksimal +12 Poin',
    after: 'Maksimal +25 Poin',
    reason: 'Memberi imbalan besar saat fokus mendalami mata kuliah materi inti.',
  },
  {
    name: 'The 1-3-5 Rule',
    type: 'BUFF',
    param: 'Suntikan Tugas Lain & Istirahat',
    before: '+3 ke 1 tugas, rehat 2x',
    after: '+7 ke 2 tugas, Energi rehat 2x',
    reason: 'Memperkuat efisiensi prioritas pagi hari ke tugas-tugas aktif di meja.',
  },
  {
    name: 'Time Blocking',
    type: 'ADJUST',
    param: 'Efek Progres & Penalti Rehat',
    before: 'Progres +35%, Rehat -50% (Paripurna)',
    after: 'Progres +25%, Rehat -25% (Langka)',
    reason: 'Penalti pemulihan istirahat diperingan agar tidak menjebak pemain dalam spiral kelelahan.',
  },
  {
    name: 'WOOP Framework',
    type: 'ADJUST',
    param: 'Durasi Kunci Batas Stres',
    before: '3 Babak',
    after: '2 Babak',
    reason: 'Menyeimbangkan durasi kebal stres agar fase tantangan tetap berbobot.',
  },
  {
    name: 'Premortem Analysis',
    type: 'BUFF',
    param: 'Pengali Belajar saat Stres 9',
    before: '1.5x (+50%)',
    after: '1.75x (+75%)',
    reason: 'Strategi taruhan risiko tinggi di ambang batas burnout mendapat imbalan belajar masif.',
  },
  {
    name: 'Metode Feynman',
    type: 'BUFF',
    param: 'Bonus Poin Pemahaman',
    before: '+20% (3 Babak)',
    after: '+25% (3 Babak)',
    reason: 'Penguatan pemahaman materi secara konsisten di seluruh aktivitas belajar.',
  },
  {
    name: 'Active Recall & Flashcard',
    type: 'BUFF',
    param: 'Bonus Pemahaman Mandiri',
    before: '+12% (Biasa)',
    after: '+17% (Langka)',
    reason: 'Uji ingatan mandiri kini memberikan lonjakan pemahaman yang jauh lebih solid.',
  },
  {
    name: 'SQ3R Method',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Rendah (Epik)',
    after: 'Sedang (Langka)',
    reason: 'Dipindahkan ke tier Langka agar lebih sering muncul saat pemain menyusun strategi bacaan.',
  },
  {
    name: 'The Blurting Method',
    type: 'BUFF',
    param: 'Suntikan Progres per Pemahaman',
    before: '+2 Kemajuan per 1 Pemahaman',
    after: '+4 Kemajuan per 1 Pemahaman',
    reason: 'Setiap penyerapan materi kuliah melipatgandakan progres seluruh tugas aktif di meja.',
  },
  {
    name: 'Interleaving Method',
    type: 'BUFF',
    param: 'Bonus Pergantian Mata Kuliah',
    before: '+50% Pemahaman & +4 Progres',
    after: '+15 Pemahaman & +10 Progres (+5 tiap ganti)',
    reason: 'Belajar silang antar-matkul kini memberi bonus bertingkat yang terus membesar.',
  },
  {
    name: 'Leitner System',
    type: 'BUFF',
    param: 'Skala Kotak Hafalan Bertingkat',
    before: 'Kotak 1: +8, Kotak 2: +12, Kotak 3: +16',
    after: 'Kotak 1: +10, Kotak 2: +15, Kotak 3: +20',
    reason: 'Penguasaan hafalan materi jangka panjang menerima peningkatan nilai poin di tiap kotak.',
  },
  {
    name: 'Mind Mapping',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Tinggi (Biasa)',
    reason: 'Mempermudah pemain pemula mendapatkan kartu pemetaan materi sejak chapter awal.',
  },
  {
    name: 'Dual Coding',
    type: 'BUFF',
    param: 'Salinan Pemahaman ke Matkul Lain',
    before: 'Salin +6 Pemahaman',
    after: 'Salin +10 Pemahaman',
    reason: 'Paduan visual dan teks menyebarkan pemahaman lebih banyak ke matkul lain secara acak.',
  },
  {
    name: 'Sistem Kebut Semalam (SKS)',
    type: 'REWORK',
    param: 'Waktu & Mekanik Eksekusi',
    before: 'Khusus Malam & Tugas Akhir',
    after: 'Bebas Babak, kumpul otomatis/paksa, jaminan Hari 16',
    reason: 'Menjadi kartu pamungkas yang pasti muncul di hari ke-16 untuk menuntaskan sisa beban kuliah.',
  },
  {
    name: 'Matriks Eisenhower',
    type: 'BUFF',
    param: 'Bonus Pasif Pengerjaan Tugas',
    before: 'Flat +4 (3 Babak)',
    after: 'Flat +8 (3 Babak)',
    reason: 'Pengerjaan tugas di 3 babak ke depan menerima suntikan progres ganda.',
  },
  {
    name: 'Structured Procrastination',
    type: 'BUFF',
    param: 'Cicilan Tugas Tambahan',
    before: '+12% ke 2 tugas meja (Langka)',
    after: 'Flat +15 ke 2 tugas acak (meja/laci, Epik)',
    reason: 'Cicilan tugas kini menembus tugas yang tersimpan di dalam Laci Tugas tanpa perlu ditaruh di meja.',
  },
  {
    name: 'Action Method Sprint',
    type: 'BUFF',
    param: 'Syarat Energi & Lonjakan Kilat',
    before: 'Energi > 7 (Bonus +8)',
    after: 'Energi ≥ 8 (Bonus +10, Total +21)',
    reason: 'Menghargai stamina optimal untuk lonjakan progres instan dalam menyelesaikan tugas mendesak.',
  },
  {
    name: 'Ivy Lee Method',
    type: 'BUFF',
    param: 'Suntikan Tugas Malam',
    before: '+6 Kemajuan (Langka)',
    after: '+10 Kemajuan (Epik)',
    reason: 'Perencanaan 6 prioritas malam memberi bekal tugas yang lebih mantap untuk pagi berikutnya.',
  },
  {
    name: 'Flow State Sprint',
    type: 'BUFF',
    param: 'Syarat Stres, Progres, & Kunci',
    before: 'Stres < 6, +6 Progres, Kunci 1 Babak',
    after: 'Stres < 4, +10 Progres, Kunci 2 Babak',
    reason: 'Peningkatan imersi fokus konsentrasi tinggi tanpa penambahan stres selama 2 babak penuh.',
  },
  {
    name: 'Kanban Focus',
    type: 'BUFF',
    param: 'Pengali Tugas Aktif di Meja',
    before: '4x per tugas aktif',
    after: '6x per tugas aktif (1: +6, 2: +12, 3: +18)',
    reason: 'Mengapresiasi pemain yang berani mengelola banyak tugas aktif sekaligus di atas meja belajar.',
  },
  {
    name: 'Rubber Duck Debugging',
    type: 'BUFF',
    param: 'Biaya & Kombo Masuk Kuliah',
    before: 'Biaya 4⚡, Pemahaman 2x (Langka)',
    after: 'Biaya 0⚡ (GRATIS), Pemahaman 2x, +2⚡, -3 Stres, +2 Joy (Epik)',
    reason: 'Sangat memuaskan jika dimainkan sehabis jam perkuliahan atau belajar intensif.',
  },
  {
    name: 'Biological Prime Time',
    type: 'BUFF',
    param: 'Skala Nilai Ritme Tubuh',
    before: 'Nilai kecil (+2 Joy, +6 Progres) (Langka)',
    after: 'Pagi +5J/+15U, Siang +15P/+20U, Sore +6⚡/-4S, Malam -10S/-5J/+6⚡ (Epik)',
    reason: 'Lonjakan angka masif mengikuti ritme jam biologis alami tubuh mahasiswa sepanjang hari.',
  },
  {
    name: 'Hukum Parkinson',
    type: 'BUFF',
    param: 'Syarat Deadline & Lonjakan Panik',
    before: 'Sisa ≤ 1 Hari (Bonus +10) (Langka)',
    after: 'Sisa ≤ 2 Hari (Bonus +12, Total +26) (Epik)',
    reason: 'Jendela aktivasi diperlonggar hingga 8 babak untuk eksekusi tugas mepet deadline.',
  },
  {
    name: 'Habit Stacking',
    type: 'BUFF',
    param: 'Akumulasi Cicilan per Penggunaan',
    before: 'Bonus +4 / stack (Langka)',
    after: 'Bonus +6 / stack (+6 di ke-2, +12 di ke-3, +18 di ke-4) (Epik)',
    reason: 'Peningkatan nilai eksponensial bagi pemain yang konsisten mempertahankan kebiasaan belajar.',
  },
];

// =========================================================================
// 1. IN-MENU CAMPUS BULLETIN & EVENT WIDGET (Mading Pengumuman & Log Pembaruan)
// =========================================================================

// 1A. TRIGGER BUTTON (Kiri Atas Meja Belajar)
export interface CampusBulletinButtonProps {
  onClick: () => void;
}

export const CampusBulletinButton: React.FC<CampusBulletinButtonProps> = ({ onClick }) => {
  return (
    <div className="relative group select-none pointer-events-auto">
      <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-150" />
      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          onClick();
        }}
        className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF6EE] hover:bg-white border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-[#3D2614] shadow-xs cursor-pointer transition-all active:scale-95 flat-sheen"
      >
        <div className="w-9 h-9 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309] shrink-0 shadow-2xs">
          <Newspaper size={18} />
        </div>
        <div className="flex flex-col text-left pr-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-wide uppercase text-[#3D2614]">WARTA KAMPUS</span>
            <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider animate-pulse">
              BARU
            </span>
          </div>
          <span className="text-xs font-bold text-[#7A583A]">
            v2.0 · Rilis 2.0 &amp; Catatan Balancing
          </span>
        </div>
      </button>
    </div>
  );
};

// 1B. FULL POP-UP MODAL (Warta Kampus v2.0)
export interface CampusBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusBulletinModal: React.FC<CampusBulletinModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<BulletinTab>('release');
  const [patchFilter, setPatchFilter] = useState<'ALL' | 'BUFF' | 'ADJUST' | 'REWORK'>('ALL');

  const tabs: { id: BulletinTab; label: string; icon: React.ReactNode }[] = [
    { id: 'release', label: 'Rilis 2.0', icon: <Sparkles size={14} /> },
    { id: 'cards', label: 'Catatan Kartu', icon: <Layers size={14} /> },
    { id: 'mobile', label: 'Mobile & Tab', icon: <Smartphone size={14} /> },
    { id: 'app', label: 'App Mahasiswa', icon: <ClipboardList size={14} /> },
  ];

  const currentTabIdx = tabs.findIndex((t) => t.id === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const prevIdx = (currentTabIdx - 1 + tabs.length) % tabs.length;
    setActiveTab(tabs[prevIdx].id);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const nextIdx = (currentTabIdx + 1) % tabs.length;
    setActiveTab(tabs[nextIdx].id);
  };

  const selectTab = (tab: BulletinTab) => {
    soundManager.playSfx('click');
    setActiveTab(tab);
  };

  const filteredPatchNotes = CARD_PATCH_NOTES.filter((note) => {
    if (patchFilter === 'ALL') return true;
    return note.type === patchFilter;
  });

  if (!isOpen) return null;

  return (
    <ModalBackdrop zIndex="z-[105]" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-[860px] max-w-[95vw] h-[640px] max-h-[92vh] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl p-6 shadow-2xl z-10 flex flex-col justify-between select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Washi Tape */}
        <div
          className="absolute -top-3 left-8 z-20 px-3.5 py-1 text-xs font-black tracking-widest uppercase border border-[#CBB59D] select-none pointer-events-none shadow-xs flex items-center gap-1.5 bg-[#EADBCE] text-[#5C3D28] -rotate-1"
          style={{ clipPath: 'polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)' }}
        >
          <Newspaper size={14} className="text-[#8C6D53]" />
          <span>PAPAN WARTA &amp; PENGUMUMAN KAMPUS</span>
        </div>

        {/* Top Header Row */}
        <div className="flex items-center justify-between pt-1 border-b-2 border-[#EADBCE] pb-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-3.5 h-3.5 rounded-full bg-[#B45309]" />
            <div>
              <h3 className="text-xl font-black text-[#3D2614] tracking-wide uppercase">
                Warta &amp; Pembaruan Kampus
              </h3>
              <p className="text-xs font-semibold text-[#8C6D53]">
                Informasi rilis, catatan balancing strategi belajar, dan utilitas mahasiswa
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              onClose();
            }}
            className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] border border-[#CBB59D] flex items-center justify-center cursor-pointer transition-colors"
            title="Tutup Warta"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Strip: Tab Pills + Arrow Controls */}
        <div className="flex items-center justify-between gap-2 pt-3 pb-1 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-xs scale-102'
                      : 'bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D] hover:bg-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Prev & Next Arrows */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              title="Warta Sebelumnya"
              className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              title="Warta Selanjutnya"
              className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="flex-1 overflow-hidden pt-2 flex flex-col min-h-0">
          <AnimatePresence mode="wait">
            {/* TAB 1: RILIS 2.0 (IKHTISAR PEMBARUAN UTAMA) */}
            {activeTab === 'release' && (
              <motion.div
                key="release"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="h-full flex flex-col gap-3 overflow-y-auto pr-1.5 custom-scrollbar"
              >
                <div className="flex items-center justify-between shrink-0">
                  <span className="text-xs font-black tracking-wider text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-1 rounded-md uppercase flex items-center gap-1">
                    <Sparkles size={13} />
                    <span>PENGUMUMAN RESMI</span>
                  </span>
                  <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                    v2.0 · Rilis 2.0
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-[#3D2614] leading-snug">
                    Jadwal-In! Versi 2.0 Resmi Dirilis!
                  </h4>
                  <p className="text-base font-semibold text-[#5C3D28] leading-relaxed mt-1">
                    Semester perkuliahan baru telah dibuka! Jadwal-In Versi 2.0 menghadirkan 6 mahasiswa baru mode mahir, penyeimbangan menyeluruh kartu teknik, stasiun musik radio vintage, serta papan arsip riwayat studi yang jauh lebih lengkap.
                  </p>
                </div>

                {/* 4 Pilar Pembaruan v2.0 */}
                <div className="space-y-2.5 bg-[#F5EFE6] p-4 rounded-2xl border-2 border-[#D4C3A3] shrink-0">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center text-[#1D4ED8] shrink-0 font-black text-xs mt-0.5">🎓</span>
                    <div className="text-sm text-[#3D2614] leading-relaxed">
                      <strong className="block text-base font-black text-[#1D4ED8]">Lengkap 6 Mahasiswa Baru Mode Mahir (Expert)</strong>
                      <span>
                        Hadir <strong>Bhumi</strong> (Psikologi - Cadangan Energi Adapt), <strong>Mahika</strong> (Kedokteran - Ritme Triage &amp; Code Blue), <strong>Rendra</strong> (Hukum - The Devil's Court), <strong>Rasheed</strong> (Robotika - AI Otonom &amp; Sudoku 4x4), <strong>Nindya</strong> (Arsitektur - Studio Charrette Immortal), dan <strong>Pia</strong> (Kimia - Trifecta 3 Reagen).
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-1 border-t border-[#D4C3A3]">
                    <span className="w-6 h-6 rounded-lg bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#166534] shrink-0 font-black text-xs mt-0.5">🃏</span>
                    <div className="text-sm text-[#3D2614] leading-relaxed">
                      <strong className="block text-base font-black text-[#166534]">Penyeimbangan Menyeluruh Kartu Teknik Belajar</strong>
                      <span>
                        Peningkatan efektivitas kartu kunci: lonjakan pemahaman materi dan cicilan tugas diperkuat agar tempo belajar lebih terasa nyata. Rincian angka per kartu dapat dicek di tab <strong>Catatan Kartu</strong>.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-1 border-t border-[#D4C3A3]">
                    <span className="w-6 h-6 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309] shrink-0 font-black text-xs mt-0.5">📻</span>
                    <div className="text-sm text-[#3D2614] leading-relaxed">
                      <strong className="block text-base font-black text-[#B45309]">Pengaturan Baru &amp; Radio Analog Vintage</strong>
                      <span>
                        Desain ulang modal pengaturan bergaya binder buku catatan, dilengkapi kenop tuning radio analog untuk menyetel stasiun musik ambience kampus, pengaturan kecepatan dialog, dan layar penuh.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-1 border-t border-[#D4C3A3]">
                    <span className="w-6 h-6 rounded-lg bg-[#F3E8FF] border border-[#D8B4FE] flex items-center justify-center text-[#6B21A8] shrink-0 font-black text-xs mt-0.5">📌</span>
                    <div className="text-sm text-[#3D2614] leading-relaxed">
                      <strong className="block text-base font-black text-[#6B21A8]">Papan Arsip Riwayat &amp; Fitur Pin Run</strong>
                      <span>
                        Sematkan hingga 5 riwayat run terbaik agar tidak tertimpa, telusuri log aksi babak per babak secara detail, serta tinjau evaluasi psikologis regulasi diri MAPS-15.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: CATATAN BALANCING KARTU (PATCH NOTES V2.0) */}
            {activeTab === 'cards' && (
              <motion.div
                key="cards"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="h-full flex flex-col gap-2.5 overflow-hidden"
              >
                {/* Header Sub-bar & Filter Pills */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#EADBCE] pb-2 shrink-0">
                  <div>
                    <h4 className="text-lg font-black text-[#3D2614] flex items-center gap-2">
                      <SlidersHorizontal size={18} className="text-[#B45309]" />
                      <span>Catatan Balancing Kartu Teknik (v2.0)</span>
                    </h4>
                    <p className="text-xs font-semibold text-[#7A583A]">
                      Komparasi nilai sebelum vs sesudah dan penjelasan hitungan mekanik gameplay
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {(['ALL', 'BUFF', 'ADJUST', 'REWORK'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setPatchFilter(f)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer border transition-colors ${
                          patchFilter === f
                            ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
                            : 'bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D] hover:bg-white'
                        }`}
                      >
                        {f === 'ALL' ? 'Semua' : f}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scrollable Comparison List */}
                <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar space-y-2.5">
                  {filteredPatchNotes.map((note) => {
                    const badgeStyle =
                      note.type === 'BUFF'
                        ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                        : note.type === 'REWORK'
                        ? 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]'
                        : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]';

                    return (
                      <div
                        key={note.name}
                        className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3 sm:p-3.5 shadow-2xs flex flex-col gap-2"
                      >
                        {/* Top Row: Name, Badge, Parameter */}
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-black text-[#3D2614]">{note.name}</span>
                            <span className={`px-2 py-0.5 rounded-md border text-[11px] font-black uppercase ${badgeStyle}`}>
                              {note.type}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-[#7A583A] bg-[#EADBCE] px-2.5 py-0.5 rounded-md border border-[#CBB59D]">
                            {note.param}
                          </span>
                        </div>

                        {/* Middle Row: Comparison Before -> After */}
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-black bg-[#F5EFE6] px-3 py-1.5 rounded-xl border border-[#D4C3A3] flex-wrap">
                          <span className="text-[#991B1B] line-through decoration-2">
                            Sebelum: {note.before}
                          </span>
                          <ArrowRight size={14} className="text-[#8C6D53] shrink-0" />
                          <span className="text-[#166534] flex items-center gap-1">
                            <TrendingUp size={14} className="shrink-0" />
                            <span>Sekarang: {note.after}</span>
                          </span>
                        </div>

                        {/* Bottom Row: Hitungan & Alasan */}
                        <p className="text-xs sm:text-sm font-semibold text-[#5C3D28] leading-relaxed">
                          <strong>Hitungan Mekanik:</strong> {note.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB 3: MOBILE & TABLET READY */}
            {activeTab === 'mobile' && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="h-full flex flex-col gap-3 overflow-y-auto pr-1.5 custom-scrollbar"
              >
                <div className="flex items-center justify-between shrink-0">
                  <span className="text-xs font-black tracking-wider text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-1 rounded-md uppercase flex items-center gap-1">
                    <CheckCircle2 size={13} />
                    <span>FITUR PRAKTIS</span>
                  </span>
                  <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                    Mobile &amp; Tablet Friendly
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-[#3D2614] leading-snug">
                    Mainkan Langsung di Ponsel &amp; Tablet!
                  </h4>
                  <p className="text-base font-semibold text-[#5C3D28] leading-relaxed mt-1">
                    Kini kamu bisa mengatur jadwal kuliah, melempar kartu strategi belajar, dan menuntaskan skripsi langsung dari genggaman ponsel maupun tabletmu!
                  </p>
                </div>

                {/* 3 Fitur Unggulan Mobile */}
                <div className="space-y-2.5 bg-[#F5EFE6] p-4 rounded-2xl border-2 border-[#D4C3A3] shrink-0">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#166534] shrink-0 font-black text-xs">✓</span>
                    <span><strong>1-Tap Card Throw:</strong> Lempar kartu instan sekali sentuh tanpa double klik.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center text-[#1D4ED8] shrink-0 font-black text-xs">✓</span>
                    <span><strong>Skala 16:9 Adaptif:</strong> Pas &amp; proporsional di layar landscape HP &amp; Tab.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309] shrink-0 font-black text-xs">✓</span>
                    <span><strong>Ringan &amp; Hemat Kuota:</strong> Aset teroptimasi, bebas lag, dan ramah kuota saat jeda kuliah.</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: APP JADWAL-IN (TASK MANAGER MAHASISWA NYATA) */}
            {activeTab === 'app' && (
              <motion.div
                key="app"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="h-full flex flex-col gap-3 justify-between overflow-y-auto pr-1.5 custom-scrollbar"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between shrink-0">
                    <span className="text-xs font-black tracking-wider text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-1 rounded-md uppercase flex items-center gap-1">
                      <RefreshCw size={13} />
                      <span>PRODUKTIVITAS NYATA</span>
                    </span>
                    <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                      app.jadwalin.xyz
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-black text-[#3D2614] leading-snug">
                      Aplikasi Task Manager &amp; Perencana Jadwal-In!
                    </h4>
                    <p className="text-base font-semibold text-[#5C3D28] leading-relaxed mt-1">
                      Bawa strategi manajemen waktu dari game ke kehidupan perkuliahan nyatamu! Aplikasi perencana khusus mahasiswa untuk mengatasi prokrastinasi dan mencicil tugas tanpa panik.
                    </p>
                  </div>

                  <div className="space-y-2.5 bg-[#F5EFE6] p-4 rounded-2xl border-2 border-[#D4C3A3]">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                      <span className="w-5 h-5 rounded-full bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center text-[#1D4ED8] shrink-0 font-black text-xs">📅</span>
                      <span><strong>Jadwal Kuliah &amp; Deadline:</strong> Catat matkul, SKS, ruang kelas, dan tenggat tugas terpusat.</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                      <span className="w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#166534] shrink-0 font-black text-xs">🧩</span>
                      <span><strong>Smart Task Chunking:</strong> Pecah skripsi &amp; tugas besar menjadi langkah kecil realistis.</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                      <span className="w-5 h-5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309] shrink-0 font-black text-xs">⏱️</span>
                      <span><strong>Focus Timer Pomodoro:</strong> Integrasi teknik kartu belajar langsung di dunia nyata.</span>
                    </div>
                  </div>
                </div>

                {/* Direct CTA Button to app.jadwalin.xyz */}
                <a
                  href="https://app.jadwalin.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playSfx('click')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FAF6EE] text-sm font-black cursor-pointer transition-colors flat-sheen shadow-xs shrink-0"
                >
                  <span>Buka Jadwal-In Task Manager (app.jadwalin.xyz)</span>
                  <ExternalLink size={16} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-[#EADBCE] shrink-0">
          <span className="text-xs font-bold text-[#8C6D53]">
            {activeTab === 'app'
              ? 'Tautan resmi: app.jadwalin.xyz'
              : activeTab === 'cards'
              ? 'Seluruh formula kartu dihitung deterministik di engine permainan'
              : activeTab === 'mobile'
              ? 'Teruji optimal pada Chrome Mobile & Android'
              : 'Jadwal-In! Versi 2.0 · Game Manajemen Waktu Mahasiswa'}
          </span>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-xs font-black cursor-pointer transition-colors"
          >
            Tutup Warta
          </button>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};

// Backward-compatible alias for existing imports
export const CampusBulletinWidget: React.FC<{ onOpenModal?: () => void; isModalOpen?: boolean }> = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <CampusBulletinButton onClick={() => setIsOpen(true)} />
      <CampusBulletinModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export const TeaserVideoWidget = CampusBulletinWidget;

// Deprecated no-op placeholder for TeaserVideoModal to avoid any breaking imports
export const TeaserVideoModal: React.FC<{ isOpen?: boolean; onClose?: () => void }> = () => null;
