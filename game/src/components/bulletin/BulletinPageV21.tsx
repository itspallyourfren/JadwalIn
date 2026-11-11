// src/components/bulletin/BulletinPageV21.tsx - Tab Halaman Edisi 2.1 (20 Kartu Baru & 5 Logical Fallacies)
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, AlertTriangle, Layers, Search } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { V21_NEW_CARDS, type V21CardGroup } from '../../data/patchNotesData';

export const BulletinPageV21: React.FC = () => {
  const [v21Filter, setV21Filter] = useState<'ALL' | V21CardGroup>('ALL');
  const [v21Search, setV21Search] = useState('');

  const v21Counts = useMemo(() => ({
    ALL: V21_NEW_CARDS.length,
    RECOVERY: V21_NEW_CARDS.filter((c) => c.group === 'RECOVERY').length,
    COGNITIVE: V21_NEW_CARDS.filter((c) => c.group === 'COGNITIVE').length,
    EXEC_SOCIAL: V21_NEW_CARDS.filter((c) => c.group === 'EXEC_SOCIAL').length,
    FALLACY: V21_NEW_CARDS.filter((c) => c.group === 'FALLACY').length,
  }), []);

  const filteredV21Cards = useMemo(() => {
    return V21_NEW_CARDS.filter((card) => {
      const matchGroup = v21Filter === 'ALL' || card.group === v21Filter;
      const q = v21Search.trim().toLowerCase();
      const matchSearch =
        !q ||
        card.name.toLowerCase().includes(q) ||
        card.desc.toLowerCase().includes(q) ||
        card.categoryLabel.toLowerCase().includes(q);
      return matchGroup && matchSearch;
    });
  }, [v21Filter, v21Search]);

  return (
    <motion.div
      key="page-v21"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 overflow-y-auto lg:overflow-hidden pr-1 custom-scrollbar"
    >
      <div className="col-span-12 lg:col-span-5 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 shadow-md overflow-y-auto custom-scrollbar">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5] text-xs font-black uppercase tracking-wider">
              TERBARU · EDISI 2.1
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              Ekspansi Pustaka Teknik
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#3D2614] leading-tight">
            20 Kartu Teknik V2, 5 Logical Fallacy &amp; Wajah Kartu 5-Stat Real-Time!
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            Meja belajar kini dilengkapi 20 metode belajar ilmiah baru, ancaman 5 kartu pasif <em>Kesesatan Logika</em> saat stres malam hari memuncak, serta bingkai kartu fisik baru yang langsung menampilkan angka hasil akhir secara otomatis!
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="bg-[#FFFBEB] border-2 border-[#D4C3A3] rounded-xl p-3 space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
              <Sparkles size={14} /> 01 · MEKANIK TANGAN &amp; PILIHAN V2
            </span>
            <p className="text-sm font-semibold text-[#3D2614] leading-snug">
              Tangan kartu kini bisa meluas hingga <strong>5 kartu</strong>, dilengkapi fitur <em>Memori Jangka Panjang</em> per Bab, kartu <em>Spaced Echo</em> yang terus menguat tiap pagi, dan kuis refleksi interaktif!
            </p>
          </div>

          <div className="bg-[#FEF2F2] border-2 border-[#FCA5A5] rounded-xl p-3 space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#B91C1C] flex items-center gap-1.5">
              <AlertTriangle size={14} /> 02 · WASPADA 5 KARTU LOGICAL FALLACY
            </span>
            <p className="text-sm font-semibold text-[#3D2614] leading-snug">
              Begadang dengan Stres tinggi berisiko menyusupkan kartu <em>Kesesatan Logika</em> ke dekmu. Kartu ini tidak bisa dimainkan, memberi penalti pasif selama di tangan, dan hanya bisa dibuang lewat <strong>Rapikan Catatan Belajar</strong>!
            </p>
          </div>

          <div className="bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-xl p-3 space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#166534] flex items-center gap-1.5">
              <Layers size={14} /> 03 · KARTU FISIK 5-STAT OTOMATIS &amp; BINDER
            </span>
            <p className="text-sm font-semibold text-[#3D2614] leading-snug">
              Kelima angka pada kartu fisik kini langsung berubah (berdenyut hijau/merah) mengikuti tugas yang kamu pilih di meja, dengan deskripsi 1 kalimat ringkas bebas rumus!
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col gap-3 shadow-md overflow-hidden">
        <div className="flex flex-col gap-2.5 border-b-2 border-[#D4C3A3] pb-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
              <BookOpen size={15} className="text-[#B45309]" />
              <span>KATALOG 25 KARTU BARU V2.1:</span>
            </span>
            <div className="relative flex items-center min-w-[210px]">
              <Search size={14} className="absolute left-2.5 text-[#7A583A] pointer-events-none" />
              <input
                type="text"
                value={v21Search}
                onChange={(e) => setV21Search(e.target.value)}
                placeholder="Cari kartu V2 / Fallacy..."
                className="w-full pl-8 pr-7 py-1 rounded-xl bg-[#F5EFE6] border-2 border-[#D4C3A3] focus:border-[#3D2614] text-xs font-bold text-[#3D2614] placeholder:text-[#A38262] outline-none"
              />
              {v21Search && (
                <button
                  type="button"
                  onClick={() => setV21Search('')}
                  className="absolute right-2 text-xs font-black text-[#7A583A] hover:text-[#3D2614] cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(
              [
                { id: 'ALL', label: `Semua (${v21Counts.ALL})` },
                { id: 'RECOVERY', label: `Pemulihan (${v21Counts.RECOVERY})` },
                { id: 'COGNITIVE', label: `Kognitif & Metakognisi (${v21Counts.COGNITIVE})` },
                { id: 'EXEC_SOCIAL', label: `Eksekusi & Sosial (${v21Counts.EXEC_SOCIAL})` },
                { id: 'FALLACY', label: `Logical Fallacy (${v21Counts.FALLACY})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setV21Filter(f.id);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                  v21Filter === f.id
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                    : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
          {filteredV21Cards.map((card) => {
            const isFallacy = card.group === 'FALLACY';
            return (
              <div
                key={card.name}
                className={`rounded-2xl border-2 p-3 flex flex-col gap-1.5 transition-colors ${
                  isFallacy ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F5EFE6] border-[#D4C3A3] hover:border-[#8C6D53]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h5 className="text-base font-black text-[#3D2614] leading-snug">{card.name}</h5>
                    <span className="text-xs font-bold text-[#7A583A]">{card.categoryLabel} · Waktu: {card.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-2 py-0.5 rounded-lg bg-[#FAF6EE] border border-[#CBB59D] text-xs font-black text-[#3D2614]">
                      {card.statsSummary}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg border text-xs font-black uppercase ${
                        isFallacy ? 'bg-[#B91C1C] text-[#FAF6EE] border-[#991B1B]' : 'bg-[#EADBCE] text-[#3D2614] border-[#8C6D53]'
                      }`}
                    >
                      {card.tierLabel}
                    </span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
