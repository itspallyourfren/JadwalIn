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
            innerClassName="p-7 flex flex-col justify-between text-[var(--color-coffee-roast)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-amber)]/20 border border-[var(--color-accent-amber)]/40 flex items-center justify-center text-[var(--color-coffee-roast)]">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="font-black text-2xl text-[var(--color-coffee-roast)] tracking-wide">
                    PANDUAN AKADEMIK MAHASISWA
                  </h3>
                  <p className="text-xs text-[var(--color-coffee-umber)] font-bold mt-0.5">
                    Pedoman bertahan hidup melewati 16 hari semester akhir
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="p-1.5 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] border border-[var(--color-coffee-umber)]/20 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2.5 my-3 border-b border-[var(--color-coffee-umber)]/20 pb-3 overflow-x-auto">
              {[
                { id: 'overview', label: '16 Hari & 4 Babak', icon: Calendar },
                { id: 'vitality', label: 'Vitalitas Karakter', icon: Zap },
                { id: 'tasks', label: 'Tugas & Skripsi', icon: Award },
                { id: 'mechanics', label: 'Aturan Khusus', icon: Flame },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleTabChange(id as TabType)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap relative overflow-hidden flat-sheen ${
                    activeTab === id
                      ? 'bg-[var(--color-coffee-roast)] text-white font-black'
                      : 'bg-[var(--color-paper-card)] text-[var(--color-coffee-umber)] hover:border-[var(--color-coffee-roast)] border border-[var(--color-coffee-umber)]/20'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3.5 min-h-[380px] text-xs leading-relaxed text-[var(--color-coffee-roast)]">
              {activeTab === 'overview' && (
                <div className="space-y-3.5">
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h4 className="font-black text-sm text-[var(--color-burden)] mb-1">
                      Struktur Waktu Semester
                    </h4>
                    <p className="text-[var(--color-coffee-umber)] text-xs">
                      Semester berlangsung selama <strong>16 Hari (Cycle)</strong>, dibagi
                      menjadi <strong>4 Chapter</strong> (tiap Chapter = 4 Hari).
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <span className="font-black text-sm text-[var(--color-accent-amber)] block mb-1.5">
                        4 Babak Setiap Hari:
                      </span>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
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
                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <span className="font-black text-sm text-[var(--color-understanding)] block mb-1.5">
                        Siklus Deckbuilding:
                      </span>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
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

                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20 col-span-2">
                      <span className="font-black text-sm text-[var(--color-accent-amber)] block mb-1">
                        Tombol Eksekusi & Proteksi Anti-Skip:
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Tombol tengah otomatis terkunci redup saat belum ada aksi dipilih, sehingga kamu tidak akan sengaja melewatkan babak. Begitu kamu memilih kartu atau tombol istirahat, tombol akan aktif. Jika kehabisan energi dan istirahat terkunci, tombol beralih menjadi aksi darurat <em>LEWATI BABAK INI</em>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'vitality' && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 bg-[var(--color-paper-card)] border border-[var(--color-energy)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-energy)] text-sm block mb-1">
                        ⚡ ENERGI (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Bahan bakar aksi pengerjaan kartu teknik belajar. Habis energi
                        berarti tidak bisa beraksi hingga istirahat.
                      </p>
                    </div>
                    <div className="p-4 bg-[var(--color-paper-card)] border border-[var(--color-joy)]/40 rounded-2xl">
                      <span className="font-black text-[var(--color-coffee-roast)] text-sm block mb-1">
                        ★ JOY (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Kebahagiaan & semangat hidup. Jika{' '}
                        <strong>Joy = 0 selama 4 babak beruntun</strong>, mahasiswa
                        mengalami <em>Total Apathy</em> (Game Over).
                      </p>
                    </div>
                    <div className="p-4 bg-[var(--color-paper-card)] border border-[var(--color-stress)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-stress)] text-sm block mb-1">
                        ⚠ STRES (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Tekanan mental akademik. Jika{' '}
                        <strong>Stres = 10 selama 3 babak beruntun</strong>, mahasiswa
                        mengalami <em>Burnout Total</em> (Game Over).
                      </p>
                    </div>
                  </div>
                  <div className="p-4 bg-[var(--color-paper-card)] border border-[var(--color-burden)]/30 rounded-2xl flex items-start gap-3">
                    <AlertCircle
                      size={20}
                      className="text-[var(--color-burden)] shrink-0 mt-0.5"
                    />
                    <div>
                      <h5 className="font-black text-sm text-[var(--color-coffee-roast)]">
                        Beban Mental (Mental Burden)
                      </h5>
                      <p className="text-xs text-[var(--color-coffee-umber)] mt-0.5 leading-relaxed">
                        Beban mental dihitung dari akumulasi skala tugas yang sedang
                        aktif. Jika melebihi batas 6 poin, konsumsi energi pengerjaan kartu
                        akan melonjak drastis.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-3.5">
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h4 className="font-black text-sm text-[var(--color-understanding)] mb-1">
                      Dual Indikator Tugas:
                    </h4>
                    <p className="text-xs text-[var(--color-coffee-umber)]">
                      Setiap kartu tugas di meja memiliki 2 indikator pengukur:
                    </p>
                    <div className="grid grid-cols-2 gap-3 mt-2.5">
                      <div className="p-3 bg-[var(--color-paper-light)] rounded-xl border border-[var(--color-coffee-umber)]/20">
                        <strong className="text-xs text-[var(--color-understanding)] block mb-0.5 font-black">
                          1. Poin Pemahaman Matkul
                        </strong>
                        <span className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                          Akumulasi pengetahuan mata kuliah. Menjamin mutu pengerjaan
                          tugas & menaikkan proyeksi nilai semester.
                        </span>
                      </div>
                      <div className="p-3 bg-[var(--color-paper-light)] rounded-xl border border-[var(--color-coffee-umber)]/20">
                        <strong className="text-xs text-[var(--color-accent-amber)] block mb-0.5 font-black">
                          2. Progres Pengerjaan
                        </strong>
                        <span className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                          Persentase cicilan tugas (0% s/d 100%). Tugas harus mencapai 100%
                          sebelum deadline habis agar tidak gugur.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[var(--color-paper-card)] border border-[var(--color-accent-amber)]/40 rounded-2xl">
                    <h5 className="font-black text-sm text-[var(--color-coffee-roast)]">
                      The 85% Rule (Skripsi / Tugas Akhir)
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] mt-0.5 leading-relaxed">
                      Tugas Akhir yang telah mencapai <strong>progres minimal 85%</strong>{' '}
                      dapat langsung dikumpulkan secara <em>clutch</em> melalui Panel
                      Akademik tanpa harus mencapai 100%!
                    </p>
                  </div>
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h5 className="font-black text-sm text-[var(--color-understanding)] mb-0.5">
                      Notifikasi Siap Kumpul (Pojok Kanan Atas)
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      Begitu progres tugas tuntas 100%, notifikasi pop-up siap kumpul akan meluncur di pojok kanan atas meja belajarmu. Kamu bisa langsung mengumpulkan ke dosen (<em>Kumpulkan Sekarang</em>) atau menyimpannya untuk diserahkan nanti (<em>Nanti Saja</em>) lewat Panel Dossier.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'mechanics' && (
                <div className="space-y-3.5">
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h5 className="font-black text-sm text-[var(--color-understanding)] mb-0.5">
                      Istirahat Cepat (Quick Rest)
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      Aksi tanpa kartu via ikon cangkir kopi untuk memulihkan <strong>+3 Energi</strong> dan meredakan <strong>-2 Stres</strong>. Berguna saat kehabisan energi atau ingin menstabilkan vitalitas. Pilihan istirahat dapat dibatalkan kapan saja dengan tombol <em>Batal Pilih (Esc)</em>.
                    </p>
                  </div>
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h5 className="font-black text-sm text-[var(--color-stress)] mb-0.5">
                      Toleransi Bolos Kuliah
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      Sesi kuliah di kampus wajib dihadiri. Toleransi bolos hanya{' '}
                      <strong>1 kali</strong> per semester. Bolos ke-2 kali langsung
                      berujung <em>Drop Out</em> (DO).
                    </p>
                  </div>
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h5 className="font-black text-sm text-[var(--color-burden)] mb-0.5">
                      Kartu Darurat SKS (Exhaust)
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      Kartu nomor 24 (Exhaust SKS) adalah kartu darurat berdaya dorong
                      raksasa (+35 Progres). Kartu ini hanya bisa digunakan 1 kali per
                      semester dan langsung dihapus permanen dari deck setelah dimainkan.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-[var(--color-coffee-umber)]/20 flex justify-end">
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="relative overflow-hidden px-8 h-12 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-xs font-black rounded-xl flex items-center justify-center cursor-pointer transition-colors flat-sheen"
              >
                Saya Siap Berkuliah! ▶
              </button>
            </div>
          </GlassPanel>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
