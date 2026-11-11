// src/components/bulletin/BulletinPageRelease.tsx - Tab Halaman Edisi 2.0 (Headline 6 Mahasiswa Mode Mahir)
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, ArrowRight, Radio, Pin } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { EXPERT_SPOTLIGHTS } from '../../data/patchNotesData';
import type { BulletinTab } from '../CampusBulletinModal';

export interface BulletinPageReleaseProps {
  onSelectTab: (tab: BulletinTab) => void;
}

export const BulletinPageRelease: React.FC<BulletinPageReleaseProps> = ({ onSelectTab }) => {
  const [selectedExpertIdx, setSelectedExpertIdx] = useState(0);
  const activeExpert = EXPERT_SPOTLIGHTS[selectedExpertIdx];

  return (
    <motion.div
      key="page-release"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 overflow-y-auto lg:overflow-hidden pr-1 custom-scrollbar"
    >
      {/* LEFT 7 COLS: Broadsheet Newspaper Headline + Interactive Expert Roster */}
      <div className="col-span-12 lg:col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md overflow-y-auto custom-scrollbar">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider">
              BERITA UTAMA · EDISI 2.0
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              Oleh: Redaksi Kampus Jadwal-In
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#3D2614] leading-tight">
            Semester Baru Dibuka! 6 Mahasiswa Mode Mahir &amp; Wajah Baru Kampus Resmi Hadir!
          </h3>

          <p className="text-sm sm:text-base font-semibold text-[#5C3D24] leading-relaxed">
            <span className="float-left text-4xl font-black text-[#3D2614] bg-[#EADBCE] border-2 border-[#3D2614] rounded-xl px-3 py-1 mr-3 mt-0.5 leading-none">
              S
            </span>
            emester perkuliahan baru kini jauh lebih menantang dan hidup! Pembaruan besar Versi 2.0 membawa 6 karakter mahasiswa Mode Mahir dengan mekanik spesifik jurusan, perombakan rumus 32 kartu teknik belajar, radio analog FM di meja belajar, serta buku arsip transkrip KHS baru.
          </p>
        </div>

        {/* Interactive Feature: Klik Intip 6 Mahasiswa Mode Mahir */}
        <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
              <GraduationCap size={16} className="text-[#B45309]" />
              <span>PROFIL 6 MAHASISWA MODE MAHIR (KLIK UNTUK INTIP MEKANIK):</span>
            </span>
            <span className="text-xs font-black text-[#7A583A]">
              {selectedExpertIdx + 1}/6 Mahasiswa
            </span>
          </div>

          {/* 6 Character Selector Pills */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {EXPERT_SPOTLIGHTS.map((exp, idx) => {
              const isSelected = idx === selectedExpertIdx;
              return (
                <button
                  key={exp.name}
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setSelectedExpertIdx(idx);
                  }}
                  className={`px-2.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide border-2 transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-xs -translate-y-0.5'
                      : 'bg-[#FAF6EE] text-[#5C3D24] border-[#CBB59D] hover:bg-[#EADBCE]'
                  }`}
                >
                  {exp.name}
                </button>
              );
            })}
          </div>

          {/* Active Character Spotlight Card */}
          <div className="bg-[#FAF6EE] border-2 border-[#CBB59D] rounded-xl p-3.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <strong className="text-base font-black text-[#3D2614]">
                  {activeExpert.name}
                </strong>
                <span className="text-xs font-bold text-[#7A583A]">
                  · {activeExpert.major}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase ${activeExpert.badgeBg} ${activeExpert.badgeText}`}
              >
                {activeExpert.gimmick}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
              {activeExpert.desc}
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT 5 COLS: 3 Pinned Corkboard Memo Notes */}
      <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-3 overflow-y-auto custom-scrollbar">
        <div className="relative bg-[#FFFBEB] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:-rotate-1 transition-transform">
          <div className="absolute -top-2 right-5 w-4 h-4 rounded-full bg-[#DC2626] border-2 border-[#3D2614]" />
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] border-2 border-[#166534] flex items-center justify-center text-[#166534] shrink-0">
              <Layers size={20} />
            </div>
            <div className="space-y-1.5 flex-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#166534]">
                KLIPING #1 · STRATEGI DECK
              </span>
              <h4 className="text-base font-black text-[#3D2614]">
                Penyeimbangan 32 Kartu Teknik Belajar
              </h4>
              <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                Lonjakan poin pemahaman dan cicilan tugas kini jauh lebih terasa. Kartu <em>Rubber Duck</em> gratis 0⚡ dan <em>SKS</em> dijamin hadir di Hari 16!
              </p>
              <button
                type="button"
                onClick={() => onSelectTab('cards')}
                className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
              >
                <span>Buka Suplemen Kartu (Hal. 04)</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:rotate-1 transition-transform">
          <div className="absolute -top-2 left-5 w-4 h-4 rounded-full bg-[#2563EB] border-2 border-[#3D2614]" />
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] flex items-center justify-center text-[#B45309] shrink-0">
              <Radio size={20} />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#B45309]">
                KLIPING #2 · SUASANA MEJA BELAJAR
              </span>
              <h4 className="text-base font-black text-[#3D2614]">
                Radio Tuner FM Analog &amp; Pengaturan Binder
              </h4>
              <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                Geser frekuensi radio analog di menu Pengaturan untuk memilih 4 stasiun musik latar, atur kecepatan teks cerita, dan mode layar penuh.
              </p>
            </div>
          </div>
        </div>

        <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:-rotate-1 transition-transform">
          <div className="absolute -top-2 right-8 w-4 h-4 rounded-full bg-[#16A34A] border-2 border-[#3D2614]" />
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] border-2 border-[#6B21A8] flex items-center justify-center text-[#6B21A8] shrink-0">
              <Pin size={20} />
            </div>
            <div className="space-y-1 flex-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#6B21A8]">
                KLIPING #3 · REKAM JEJAK AKADEMIK
              </span>
              <h4 className="text-base font-black text-[#3D2614]">
                Buku Arsip KHS, Sematkan Run &amp; MAPS-15
              </h4>
              <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                Sematkan hingga 5 riwayat semester terbaikmu, periksa peringkat 3 kartu terfavorit, tempo keputusan, dan 3 dimensi regulasi diri.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
