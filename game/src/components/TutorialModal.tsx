// src/components/TutorialModal.tsx - Tutorial & Game Guide Modal with GlassPanel
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, Zap, Award, Flame, AlertCircle, X } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'overview' | 'vitality' | 'tasks' | 'mechanics';

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  if (!isOpen) return null;

  const handleTabChange = (tab: TabType) => {
    soundManager.playSfx('click');
    setActiveTab(tab);
  };

  return (
    <AnimatePresence>
      <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="w-[1100px] max-w-[95vw] max-h-[820px]"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-full h-full"
            innerClassName="p-8 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl bg-[var(--color-blue-sky)]/15 border border-[var(--color-blue-sky)]/30 flex items-center justify-center text-[var(--color-blue-sky)]">
                  <BookOpen size={26} />
                </div>
                <div>
                  <h3 className="font-black text-2xl text-[var(--color-ink)] tracking-wide">
                    PANDUAN AKADEMIK MAHASISWA
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)] font-bold mt-0.5">
                    Pedoman bertahan hidup melewati 16 hari semester akhir
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="p-2 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <X size={26} />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-3 my-4 border-b border-[var(--color-glass-edge-soft)] pb-3 overflow-x-auto">
              {[
                { id: 'overview', label: '16 Hari & 4 Babak', icon: Calendar },
                { id: 'vitality', label: 'Vitalitas Karakter', icon: Zap },
                { id: 'tasks', label: 'Tugas & Skripsi', icon: Award },
                { id: 'mechanics', label: 'Aturan Khusus', icon: Flame },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleTabChange(id as TabType)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === id
                      ? 'bg-[var(--color-blue-sky)]/20 text-[var(--color-blue-sky)] border border-[var(--color-blue-sky)]/40 font-black'
                      : 'bg-white/5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border border-transparent'
                  }`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto pr-3 space-y-4 min-h-[380px] text-sm leading-relaxed text-[var(--color-ink)]">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h4 className="font-black text-base text-[var(--color-blue-sky)] mb-1">
                      Struktur Waktu Semester
                    </h4>
                    <p className="text-[var(--color-ink-muted)] text-sm">
                      Semester berlangsung selama <strong>16 Hari (Cycle)</strong>, dibagi
                      menjadi <strong>4 Chapter</strong> (tiap Chapter = 4 Hari).
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                      <span className="font-black text-base text-[var(--color-accent-amber)] block mb-2">
                        4 Babak Setiap Hari:
                      </span>
                      <ul className="space-y-1.5 text-sm text-[var(--color-ink-muted)]">
                        <li>
                          • <strong>Pagi</strong>: Mulai hari, energi terisi kembali.
                        </li>
                        <li>
                          • <strong>Siang</strong>: Waktu kelas kuliah atau belajar fokus.
                        </li>
                        <li>
                          • <strong>Sore</strong>: Cicil tugas atau istirahat singkat.
                        </li>
                        <li>
                          • <strong>Malam</strong>: Babak penutup hari sebelum tidur.
                        </li>
                      </ul>
                    </div>
                    <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                      <span className="font-black text-base text-[var(--color-understanding)] block mb-2">
                        Siklus Deckbuilding:
                      </span>
                      <ul className="space-y-1.5 text-sm text-[var(--color-ink-muted)]">
                        <li>
                          • Setiap babak kamu menarik <strong>3 kartu teknik</strong>.
                        </li>
                        <li>
                          • Tiap hari genap (H-2, 4, 6...): Pilih 1 kartu baru dari draft.
                        </li>
                        <li>
                          • Di akhir Chapter: Kesempatan membakar 1 kartu (Thinning).
                        </li>
                        <li>• Kuota 2x Reroll per hari untuk mengganti tangan.</li>
                      </ul>
                    </div>

                    <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10 col-span-2">
                      <span className="font-black text-base text-[var(--color-accent-amber)] block mb-1">
                        Tombol Eksekusi & Proteksi Anti-Skip:
                      </span>
                      <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        Tombol tengah otomatis terkunci redup (<em>PILIH AKSI DULU</em>) saat belum ada aksi dipilih, sehingga kamu tidak akan sengaja melewatkan babak. Begitu kamu memilih kartu atau tombol istirahat, tombol akan menyala aktif (<em>AKSI TERPILIH</em>). Jika benar-benar kehabisan energi dan istirahat terkunci, tombol beralih menjadi aksi darurat <em>LEWATI BABAK INI</em>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'vitality' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4.5 bg-[var(--color-energy)]/15 border border-[var(--color-energy)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-energy)] text-base block mb-1.5">
                        ⚡ ENERGI (0–10)
                      </span>
                      <p className="text-sm text-[var(--color-ink-muted)]">
                        Bahan bakar aksi pengerjaan kartu teknik belajar. Habis energi
                        berarti tidak bisa beraksi hingga istirahat.
                      </p>
                    </div>
                    <div className="p-4.5 bg-[var(--color-joy)]/15 border border-[var(--color-joy)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-joy)] text-base block mb-1.5">
                        ★ JOY (0–10)
                      </span>
                      <p className="text-sm text-[var(--color-ink-muted)]">
                        Kebahagiaan & semangat hidup. Jika{' '}
                        <strong>Joy = 0 selama 4 babak beruntun</strong>, mahasiswa
                        mengalami <em>Total Apathy</em> (Game Over).
                      </p>
                    </div>
                    <div className="p-4.5 bg-[var(--color-stress)]/15 border border-[var(--color-stress)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-stress)] text-base block mb-1.5">
                        ⚠ STRES (0–10)
                      </span>
                      <p className="text-sm text-[var(--color-ink-muted)]">
                        Tekanan mental akademik. Jika{' '}
                        <strong>Stres = 10 selama 3 babak beruntun</strong>, mahasiswa
                        mengalami <em>Burnout Total</em> (Game Over).
                      </p>
                    </div>
                  </div>
                  <div className="p-4.5 bg-[var(--color-burden)]/15 border border-[var(--color-burden)]/30 rounded-2xl flex items-start gap-3.5">
                    <AlertCircle
                      size={22}
                      className="text-[var(--color-burden)] shrink-0 mt-0.5"
                    />
                    <div>
                      <h5 className="font-black text-base text-[var(--color-ink)]">
                        Beban Mental (Mental Burden)
                      </h5>
                      <p className="text-sm text-[var(--color-ink-muted)] mt-1">
                        Beban mental dihitung dari akumulasi skala tugas yang sedang
                        aktif. Jika melebihi batas 6 poin, konsumsi energi pengerjaan kartu
                        akan melonjak drastis.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-4">
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h4 className="font-black text-base text-[var(--color-understanding)] mb-1.5">
                      Dual Indikator Tugas:
                    </h4>
                    <p className="text-sm text-[var(--color-ink-muted)]">
                      Setiap kartu tugas di meja memiliki 2 indikator pengukur:
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div className="p-4 bg-black/30 rounded-xl border border-white/10">
                        <strong className="text-sm text-[var(--color-understanding)] block mb-1 font-black">
                          1. Poin Pemahaman Matkul
                        </strong>
                        <span className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                          Akumulasi pengetahuan mata kuliah. Menjamin mutu pengerjaan
                          tugas & menaikkan proyeksi nilai semester.
                        </span>
                      </div>
                      <div className="p-4 bg-black/30 rounded-xl border border-white/10">
                        <strong className="text-sm text-[var(--color-accent-amber)] block mb-1 font-black">
                          2. Progres Pengerjaan
                        </strong>
                        <span className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                          Persentase cicilan tugas (0% s/d 100%). Tugas harus mencapai 100%
                          sebelum deadline habis agar tidak gugur.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4.5 bg-[var(--color-accent-amber)]/15 border border-[var(--color-accent-amber)]/30 rounded-2xl">
                    <h5 className="font-black text-base text-[var(--color-accent-amber)]">
                      The 85% Rule (Skripsi / Tugas Akhir)
                    </h5>
                    <p className="text-sm text-[var(--color-ink)] mt-1">
                      Tugas Akhir yang telah mencapai <strong>progres minimal 85%</strong>{' '}
                      dapat langsung dikumpulkan secara <em>clutch</em> melalui Panel
                      Akademik tanpa harus mencapai 100%!
                    </p>
                  </div>
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-black text-base text-emerald-300 mb-1">
                      Notifikasi Siap Kumpul (Pojok Kanan Atas)
                    </h5>
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      Begitu progres tugas tuntas 100%, notifikasi pop-up siap kumpul akan meluncur di pojok kanan atas meja belajarmu. Kamu bisa langsung mengumpulkan ke dosen (<em>Kumpulkan Sekarang</em>) atau menyimpannya untuk diserahkan nanti (<em>Nanti Saja</em>) lewat Panel Dossier.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'mechanics' && (
                <div className="space-y-4">
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-black text-base text-emerald-300 mb-1.5">
                      Istirahat Cepat (Quick Rest)
                    </h5>
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      Aksi tanpa kartu via ikon cangkir kopi untuk memulihkan <strong>+3 Energi</strong> dan meredakan <strong>-2 Stres</strong>. Berguna saat kehabisan energi atau ingin menstabilkan vitalitas. Pilihan istirahat dapat dibatalkan kapan saja dengan tombol <em>Batal Pilih (Esc)</em>.
                    </p>
                  </div>
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-black text-base text-[var(--color-stress)] mb-1.5">
                      Toleransi Bolos Kuliah
                    </h5>
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      Sesi kuliah di kampus wajib dihadiri. Toleransi bolos hanya{' '}
                      <strong>1 kali</strong> per semester. Bolos ke-2 kali langsung
                      berujung <em>Drop Out</em> (DO).
                    </p>
                  </div>
                  <div className="p-4.5 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-black text-base text-[var(--color-blue-sky)] mb-1.5">
                      Kartu Darurat SKS (Exhaust)
                    </h5>
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      Kartu nomor 24 (Exhaust SKS) adalah kartu darurat berdaya dorong
                      raksasa (+35 Progres). Kartu ini hanya bisa digunakan 1 kali per
                      semester dan langsung dihapus permanen dari deck setelah dimainkan.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-[var(--color-glass-edge-soft)] flex justify-end">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="cursor-pointer"
              >
                <GlassPanel
                  shape="chevron"
                  tone="glass-accent"
                  className="w-64 h-13 sheen"
                  innerClassName="flex items-center justify-center font-black text-sm text-[var(--color-blue-abyss)] tracking-wider"
                >
                  Saya Siap Berkuliah! ▶
                </GlassPanel>
              </motion.div>
            </div>
          </GlassPanel>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
