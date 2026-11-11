// src/components/bulletin/BulletinPageV22.tsx - Tab Halaman Edisi 2.2 (158 Piagam Prestasi Mahasiswa)
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Sparkles, Zap, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENT_BULLETIN_HIGHLIGHTS } from '../../data/patchNotesData';

export const BulletinPageV22: React.FC = () => {
  return (
    <motion.div
      key="page-v22"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 overflow-y-auto lg:overflow-hidden pr-1 custom-scrollbar"
    >
      <div className="col-span-12 lg:col-span-5 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-md overflow-y-auto custom-scrollbar">
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D] text-xs font-black uppercase tracking-wider flex items-center gap-1">
              <Trophy size={13} /> EDISI 2.2 RESMI
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              Buku Prestasi Mahasiswa
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#3D2614] leading-tight">
            158 Piagam Prestasi Mahasiswa Resmi Disahkan Rektorat!
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            Setiap keringat dan perjuanganmu mencicil tugas kini punya catatan resminya. Mulai dari kebiasaan kecil sebelum malam hingga rekor IPK 4.00, seluruh langkahmu dihargai setimpal.
          </p>
        </div>

        <div className="space-y-2">
          <div className="bg-[#FFFBEB] border-2 border-[#D4C3A3] rounded-xl p-2.5 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
              <Sparkles size={13} /> 01 · 4 KASTA TIER PIAGAM
            </span>
            <p className="text-xs sm:text-sm font-semibold text-[#3D2614] leading-snug">
              Terbagi rapi atas <strong>Perunggu (38)</strong>, <strong>Perak (52)</strong>, <strong>Emas (44)</strong>, dan <strong>Paripurna (24)</strong> untuk 100% kepuasan pemain.
            </p>
          </div>

          <div className="bg-[#EFF6FF] border-2 border-[#93C5FD] rounded-xl p-2.5 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
              <Zap size={13} /> 02 · NOTIFIKASI SEKETIKA (TOAST)
            </span>
            <p className="text-xs sm:text-sm font-semibold text-[#3D2614] leading-snug">
              Spanduk piagam melayang otomatis di layar saat aksi belajarmu memenuhi syarat tanpa memotong alur konsentrasi bermainmu.
            </p>
          </div>

          <div className="bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-xl p-2.5 space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#166534] flex items-center gap-1.5">
              <CheckCircle2 size={13} /> 03 · REKONSILIASI MASA LALU OTOMATIS
            </span>
            <p className="text-xs sm:text-sm font-semibold text-[#3D2614] leading-snug">
              Seluruh lembar KHS semester lampau langsung dipindai otomatis begitu game dibuka untuk memberikan piagam yang sudah berhak kamu miliki!
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col gap-3 shadow-md overflow-hidden">
        <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2 shrink-0">
          <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
            <Trophy size={15} className="text-[#B45309]" />
            <span>SOROTAN 4 KASTA TIER PIAGAM:</span>
          </span>
          <span className="text-xs font-black text-[#7A583A]">
            138 DISKRIT + 20 BERTINGKAT
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
          {ACHIEVEMENT_BULLETIN_HIGHLIGHTS.map((hl) => (
            <div
              key={hl.tier}
              className="rounded-2xl border-2 border-[#D4C3A3] bg-[#F5EFE6] p-3 flex flex-col gap-1.5 hover:border-[#8C6D53] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase tracking-wider ${hl.badgeBg} ${hl.badgeText} ${hl.badgeBorder}`}>
                    {hl.tier} ({hl.count})
                  </span>
                  <h5 className="text-base font-black text-[#3D2614]">{hl.title}</h5>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#5C3D24] leading-relaxed">
                {hl.desc}
              </p>
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                <span className="text-xs font-bold text-[#8C6D53]">Contoh:</span>
                {hl.examples.map((ex) => (
                  <span key={ex} className="px-2 py-0.5 rounded-md bg-[#FAF6EE] border border-[#CBB59D] text-xs font-bold text-[#3D2614]">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FAF6EE] border-2 border-dashed border-[#8C6D53] rounded-xl p-2.5 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs font-bold text-[#3D2614]">
            <strong>Akses Penuh:</strong> Buka <em>Galeri Arsip</em> di Menu Utama untuk melihat Buku Piagam 158 Capaian lengkap beserta progresmu!
          </p>
        </div>
      </div>
    </motion.div>
  );
};
