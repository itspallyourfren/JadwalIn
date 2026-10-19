// src/components/TutorialModal.tsx - Comprehensive Academic Guide Modal with GlassPanel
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
          className="w-[1140px] max-w-[95vw] max-h-[850px]"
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
                    Pedoman lengkap 16 hari semester, rumus perhitungan, anatomi UI, dan standar kelulusan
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
                { id: 'overview', label: 'Waktu, Kuliah & Kartu', icon: Calendar },
                { id: 'vitality', label: '3 Stat, Beban & Karakter', icon: Zap },
                { id: 'tasks', label: 'Dossier, Pin & Nilai', icon: Award },
                { id: 'mechanics', label: 'Rumus & Cara Menang', icon: Flame },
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
            <div className="flex-1 overflow-y-auto pr-2 space-y-3.5 min-h-[410px] text-xs leading-relaxed text-[var(--color-coffee-roast)]">
              {activeTab === 'overview' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <span className="font-black text-sm text-[var(--color-accent-amber)] block mb-1.5">
                        16 Hari (4 Chapter) &amp; 4 Babak Harian:
                      </span>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
                        <li>
                          • <strong>Pagi → Siang → Sore → Malam</strong> (1 aksi per babak).
                        </li>
                        <li>
                          • <strong>Pergantian Hari</strong>: Energi pulih <strong>+3</strong> (atau penuh <strong>10</strong> jika memakai kartu Tidur di malam hari).
                        </li>
                        <li>
                          • <strong>Hari Genap (H-2, 4, 6...)</strong>: Pilih 1 kartu baru dari 3 opsi (Draft).
                        </li>
                        <li>
                          • <strong>Akhir Chapter (H-4, 8, 12)</strong>: Hapus 1 kartu lemah dari deck (Thinning).
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <span className="font-black text-sm text-[var(--color-stress)] block mb-1.5">
                        Momen Kuliah Wajib (Hadir vs Bolos):
                      </span>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
                        <li>
                          • Muncul otomatis pada jadwal kuliah karaktermu.
                        </li>
                        <li>
                          • <strong>Hadiri Kelas</strong>: Biaya <strong>-3 Energi, -2 Joy, +1 Stres</strong>, langsung memberi <strong>+15 Poin Pemahaman</strong> matkul terkait.
                        </li>
                        <li>
                          • <strong>Bolos Kuliah</strong>: Dapat <strong>+2 Joy</strong> &amp; hemat energi untuk kejar deadline, <strong>TAPI toleransi bolos maksimal 1x</strong> per semester. Bolos ke-2 langsung <em>Drop Out</em> (END_09)!
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20 col-span-2">
                      <span className="font-black text-sm text-[var(--color-understanding)] block mb-1">
                        Bedah Kotak Detail Kartu Teknik (4 Bagian):
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Saat menyorot/memilih 1 dari 3 kartu di tangan, kotak detail di kanan menampilkan: <strong>(1) Header</strong>: Kode ID, tingkat <em>Rarity</em> (Sangat Rendah s/d Tinggi), dan <em>Syarat Babak</em> (Bebas atau spesifik Pagi/Siang/Sore/Malam); <strong>(2) Dampak Vitalitas</strong>: perubahan Energi, Joy, Stres (beserta pratinjau di bar atas); <strong>(3) Output Akademik</strong>: Poin Pemahaman (+pt) &amp; Progres Dasar (+pt); <strong>(4) Efek Khusus &amp; Status</strong>: bonus buff/kombo atau <em>Exhaust</em> (1x pakai per semester seperti Kartu SKS +35 Progres), serta indikator <em>Pratinjau</em> vs <em>Terkunci Siap Dieksekusi</em>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'vitality' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-energy)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-energy)] text-sm block mb-1">
                        ⚡ ENERGI (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Stamina memainkan kartu teknik &amp; hadir kuliah. Jika 0, kamu tidak bisa memakai kartu berbiaya energi. Pulihkan via tidur malam atau tombol <strong>Istirahat Cepat (+3 Energi, -2 Stres)</strong>.
                      </p>
                    </div>
                    <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-joy)]/40 rounded-2xl">
                      <span className="font-black text-[var(--color-coffee-roast)] text-sm block mb-1">
                        ★ JOY (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        <strong>Joy &gt; 7</strong> mengaktifkan <em>Confidence Boost</em> (otomatis 1x undi ulang jika mendapat nilai terendah saat kumpul tugas). Awas: <strong>Joy = 0 selama 4 babak beruntun</strong> = <em>Total Apathy</em> (DO)!
                      </p>
                    </div>
                    <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-stress)]/30 rounded-2xl">
                      <span className="font-black text-[var(--color-stress)] text-sm block mb-1">
                        ⚠ STRES (0–10)
                      </span>
                      <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        <strong>Stres ≥ 8</strong> memotong pengali progres kartu jadi <strong>0.85x</strong> (+25% risiko turun nilai). <strong>Stres = 10</strong> memotong progres jadi <strong>0.65x</strong>, dan jika bertahan <strong>3 babak beruntun</strong> = <em>Total Burnout</em> (DO)!
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-burden)]/30 rounded-2xl flex items-start gap-3">
                      <AlertCircle size={18} className="text-[var(--color-burden)] shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-black text-sm text-[var(--color-coffee-roast)]">
                          Beban Mental (Maks Aman: 6)
                        </h5>
                        <p className="text-xs text-[var(--color-coffee-umber)] mt-0.5 leading-relaxed">
                          Dihitung dari tugas aktif: Kecil (1), Sedang (2), Besar (3), Skripsi (4), ditambah +1 jika ada tugas 0% selama ≥ 4 babak. Lewat dari 6 membuat biaya energi kartu membengkak! Beban ≤ 5 menurunkan -1 Stres tiap pagi; Beban ≥ 8 menambah +1 Stres.
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-2xl">
                      <h5 className="font-black text-sm text-[var(--color-coffee-roast)]">
                        Pop-up Profil Karakter &amp; Baki Kondisi
                      </h5>
                      <p className="text-xs text-[var(--color-coffee-umber)] mt-0.5 leading-relaxed">
                        Klik <strong>foto profil atau ikon (i)</strong> di pojok kiri atas untuk membuka pop-up karakter yang memuat <em>Trait Positif</em>, <em>Trait Negatif</em>, dan <em>Jadwal Kemunculan Skripsi</em>. Di sebelahnya terdapat baki ikon <strong>Kondisi Aktif (Buff/Debuff)</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-3">
                  <div className="p-4 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h4 className="font-black text-sm text-[var(--color-understanding)] mb-1">
                      Dossier Akademik [TAB] &amp; Strategi Pin 3 Slot Meja Belajar (How &amp; When):
                    </h4>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      Meja belajar utama menampung <strong>3 tugas yang disematkan (Pinned)</strong>. Buka <strong>Dossier [TAB]</strong> lalu klik <strong>+ PIN KE MEJA</strong> untuk memasang tugas, atau klik <strong>[X] / LEPAS PIN</strong> untuk menggantinya. <strong>Kapan harus Pin?</strong> Prioritaskan menyematkan tugas yang <em>sisa babaknya paling mendesak</em> atau tugas yang <em>mata kuliahnya sudah tinggi poin pemahamannya</em> agar bonus pengali progres bekerja maksimal!
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <strong className="text-xs text-[var(--color-understanding)] block mb-1 font-black">
                        1. Bar Atas: Poin Pemahaman Matkul (0–120 pt)
                      </strong>
                      <span className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Bersifat <em>Shared Pool</em> per mata kuliah. Menentukan <strong>Nilai Huruf (A–E)</strong> saat tugas dikumpulkan sekaligus mempercepat <strong>Rumus Pengali Progres</strong> hingga <strong>2.0x</strong>. Standar nilai: <strong>91–120 pt = A (80%)</strong>, <strong>71–90 = A/B+</strong>, <strong>46–70 = B+/B</strong>, <strong>26–45 = C+/C</strong>, <strong>11–25 = D</strong>, <strong>0–10 = E</strong>.
                      </span>
                    </div>
                    <div className="p-3.5 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <strong className="text-xs text-[var(--color-accent-amber)] block mb-1 font-black">
                        2. Bar Bawah: Progres Tugas &amp; The 85% Clutch Rule
                      </strong>
                      <span className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                        Tugas reguler wajib mencapai <strong>100%</strong> sebelum sisa babak habis (jika kedaluwarsa, hanya mendapat nilai parsial C/D/E). Khusus <strong>Skripsi (Tugas Akhir)</strong>, tersedia tombol <strong>85% CLUTCH KUMPUL</strong> saat progres ≥ 85% untuk lulus darurat (nilai turun 1 tier; tidak berlaku untuk Celyn).
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'mechanics' && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                    <h5 className="font-black text-sm text-[var(--color-understanding)] mb-1">
                      Rumus Perhitungan Progres Kartu &amp; Evaluasi IPK
                    </h5>
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
                      <strong>Rumus Progres Tugas:</strong> <code>Total Progres = Progres Dasar Kartu × min(2.0, 1 + Pemahaman/100) × Pengali Stres</code>.<br />
                      <strong>Perhitungan IPK:</strong> Rata-rata bobot nilai seluruh mata kuliah dikalikan SKS masing-masing.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <h5 className="font-black text-sm text-[var(--color-accent-amber)] mb-1">
                        Syarat Menang &amp; Standar Tier Ending
                      </h5>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
                        <li>
                          • <strong>Syarat Mutlak Menang</strong>: Bertahan 16 Hari + Skripsi Selesai (100% / ≥85% Clutch) + <strong>IPK ≥ 2.00</strong>.
                        </li>
                        <li>
                          • <strong>Tier S (END_01)</strong>: Skripsi 100%, IPK ≥ 3.51, Joy ≥ 7, Stres ≤ 4.
                        </li>
                        <li>
                          • <strong>Tier A (END_02 / END_03)</strong>: Skripsi 100%, IPK ≥ 3.00–3.51.
                        </li>
                        <li>
                          • <strong>Tier B &amp; C (END_04 / END_05 / END_06)</strong>: IPK ≥ 2.00 atau Lulus Clutch 85%.
                        </li>
                      </ul>
                    </div>

                    <div className="p-3.5 bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20">
                      <h5 className="font-black text-sm text-[var(--color-burden)] mb-1">
                        5 Tombol Side Dock Kanan &amp; Kontrol Bawah
                      </h5>
                      <ul className="space-y-1 text-xs text-[var(--color-coffee-umber)]">
                        <li>• <strong>Reroll (2x/hari)</strong> &amp; <strong>Istirahat Cepat (+3 Energi, -2 Stres)</strong> di kiri-kanan tombol Eksekusi.</li>
                        <li>• <strong>DOSSIER [TAB]</strong>: Transkrip nilai, IPK &amp; manajemen Pin tugas.</li>
                        <li>• <strong>DECK [D]</strong>: Lacak sisa Draw/Discard/Exhaust &amp; katalog kartu.</li>
                        <li>• <strong>LOG [L]</strong>: Riwayat babak · <strong>BANTUAN [H]</strong>: Tur tombol layar · <strong>JEDA [ESC]</strong>: Menu jeda.</li>
                      </ul>
                    </div>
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
