// src/components/bulletin/BulletinPageApp.tsx - Tab Halaman Kupon Aplikasi Nyata (app.jadwalin.xyz)
import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Flame, CheckCircle2, ExternalLink } from 'lucide-react';
import { soundManager } from '../AudioPlayer';

export const BulletinPageApp: React.FC = () => {
  return (
    <motion.div
      key="page-app"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 grid grid-cols-12 gap-5 shadow-md overflow-y-auto custom-scrollbar"
    >
      <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-[#DBEAFE] text-[#1D4ED8] border border-[#93C5FD] text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
              <Compass size={14} />
              <span>UTILITAS DUNIA NYATA</span>
            </span>
            <span className="px-3 py-1 rounded-lg bg-[#EADBCE] text-[#3D2614] text-xs font-black">
              GRATIS · TANPA IKLAN
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#3D2614] leading-tight">
            Dari Meja Game ke Kampus Nyata: Aplikasi Perencana Jadwal-In!
          </h3>

          <p className="text-base font-semibold text-[#5C3D24] leading-relaxed">
            Selesai berlatih regulasi diri di dalam game? Kini saatnya mempraktikkan langsung teknik <em>Task Chunking</em>, <em>Pomodoro</em>, dan <em>Matriks Prioritas</em> untuk tugas kuliah dan skripsimu yang sesungguhnya!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#1D4ED8]">01 · KALENDER SKS</span>
            <h5 className="text-base font-black text-[#3D2614]">Pantau Tenggat</h5>
            <p className="text-sm font-semibold text-[#5C3D24]">
              Catat jadwal kuliah, ruang kelas, dan alarm deadline tugas di satu papan.
            </p>
          </div>
          <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#166534]">02 · ANTI-PANIK</span>
            <h5 className="text-base font-black text-[#3D2614]">Pecah Tugas Besar</h5>
            <p className="text-sm font-semibold text-[#5C3D24]">
              Ubah skripsi dan laporan praktikum menjadi daftar cicilan harian yang ringan.
            </p>
          </div>
          <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#B45309]">03 · FOKUS PENUH</span>
            <h5 className="text-base font-black text-[#3D2614]">Timer Pomodoro</h5>
            <p className="text-sm font-semibold text-[#5C3D24]">
              Mulai sesi fokus 25 menit dengan pengingat istirahat agar bebas burnout.
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 flex items-center">
        <div className="w-full bg-[#FFFBEB] border-2 border-[#3D2614] border-l-4 border-l-dashed rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md relative">
          <div className="space-y-2 text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#F59E0B] text-xs font-black uppercase tracking-widest text-[#B45309]">
              ✂ KUPON AKSES MAHASISWA ✂
            </span>
            <h4 className="text-2xl font-black text-[#3D2614]">app.jadwalin.xyz</h4>
            <p className="text-sm font-semibold text-[#5C3D24]">
              Buka langsung lewat browser ponsel atau laptopmu tanpa perlu instalasi rumit.
            </p>
          </div>

          <div className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-3 space-y-1.5 text-sm font-bold text-[#3D2614]">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-[#B45309] shrink-0" />
              <span>Sinkron dengan metode belajar di game</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
              <span>Dirancang khusus untuk mahasiswa 17–25 tahun</span>
            </div>
          </div>

          <a
            href="https://app.jadwalin.xyz/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playSfx('click')}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FAF6EE] border-2 border-[#1E3A8A] text-base font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all flat-sheen shadow-md"
          >
            <span>Buka Web App Sekarang</span>
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};
