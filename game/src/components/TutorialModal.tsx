// src/components/TutorialModal.tsx - Academic Quick Guide Modal with Large, Punchy Typography
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, Zap, Award, Flame, AlertCircle, X, CheckCircle2 } from 'lucide-react';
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
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="w-[1200px] max-w-[96vw] max-h-[900px]"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-full h-full"
            innerClassName="p-8 flex flex-col justify-between text-[#3D2614]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-[#D4C3A3]/60 pb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EADBCE] border-2 border-[#CBB59D] flex items-center justify-center text-[#5C3D24] shadow-sm">
                  <BookOpen size={28} />
                </div>
                <div>
                  <h3 className="font-black text-2xl md:text-3xl text-[#3D2614] tracking-wide">
                    PANDUAN AKADEMIK MAHASISWA
                  </h3>
                  <p className="text-sm md:text-base text-[#7A583A] font-bold mt-1">
                    Pedoman lengkap 16 hari semester, cara kerja belajar, anatomi tampilan meja, dan standar kelulusan
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#FEE2E2] text-[#7A583A] hover:text-[#991B1B] border-2 border-[#D4C3A3] hover:border-[#FECACA] transition-colors cursor-pointer"
                title="Tutup Panduan"
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Tabs (Big & Punchy) */}
            <div className="flex gap-3 my-4 border-b-2 border-[#D4C3A3]/60 pb-3 overflow-x-auto">
              {[
                { id: 'overview', label: 'Waktu, Kuliah & Catatan', icon: Calendar },
                { id: 'vitality', label: '3 Stat Vital & Karakter', icon: Zap },
                { id: 'tasks', label: 'Laci Tugas, Meja & Nilai', icon: Award },
                { id: 'mechanics', label: 'Alur Main & Cara Lulus', icon: Flame },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleTabChange(id as TabType)}
                  className={`px-5 py-3 rounded-xl text-sm md:text-base font-black flex items-center gap-2.5 transition-all cursor-pointer whitespace-nowrap relative overflow-hidden flat-sheen ${
                    activeTab === id
                      ? 'bg-[#3D2614] text-[#FAF6EE] shadow-md border-2 border-[#3D2614]'
                      : 'bg-[#FAF6EE] text-[#5C3D24] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3]'
                  }`}
                >
                  <Icon size={19} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Content Body (Large Text & Clean Spacing) */}
            <div className="flex-1 overflow-y-auto pr-3 space-y-4 min-h-[440px] max-h-[560px] text-[#3D2614]">
              {/* TAB 1: Waktu, Kuliah & Kartu */}
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Waktu & Chapter */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-3 h-3 rounded-full bg-[#B45309]" />
                        <h4 className="font-black text-lg text-[#B45309]">
                          16 Hari (4 Chapter) &amp; 4 Babak Harian
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <li>
                          • <strong>4 Babak per Hari:</strong> Pagi → Siang → Sore → Malam (1 aksi kartu atau istirahat per babak).
                        </li>
                        <li>
                          • <strong>Ganti Hari:</strong> Energi pulih <strong>+3</strong> (atau penuh <strong>10</strong> jika memakai kartu Tidur Malam).
                        </li>
                        <li>
                          • <strong>Hari Genap (H-2, 4, 6...):</strong> Ambil <strong>1 ide belajar baru</strong> dari 3 pilihan (Pilih Ide Baru).
                        </li>
                        <li>
                          • <strong>Akhir Chapter (H-4, 8, 12):</strong> Hapus <strong>1 metode lama</strong> dari catatan belajarmu (Rapikan Catatan).
                        </li>
                      </ul>
                    </div>

                    {/* Kuliah Wajib */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-3 h-3 rounded-full bg-[#991B1B]" />
                        <h4 className="font-black text-lg text-[#991B1B]">
                          Kuliah Wajib: Masuk Kelas vs Bolos Kuliah
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <li>
                          • <strong>Jadwal Kuliah:</strong> Muncul otomatis di babak &amp; hari kuliah sesuai karaktermu.
                        </li>
                        <li>
                          • <strong>Masuk Kelas &amp; Simak Materi:</strong> Bayar <strong>-3 Energi, +1 Stres</strong> ➔ Dapat <strong>+20 Poin Pemahaman</strong> pada matkul bersangkutan.
                        </li>
                        <li>
                          • <strong>Bolos Kuliah:</strong> Melewati sesi kelas untuk beraktivitas bebas di meja belajar, <strong>TAPI toleransi bolos maks. 1x</strong> per semester!
                        </li>
                        <li>
                          • <strong>Awas:</strong> Bolos ke-2 kali bakal langsung <strong>dikeluarkan dari kampus (Drop Out)</strong>!
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Bedah Kotak Detail Kartu */}
                  <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-3 rounded-full bg-[#075985]" />
                      <h4 className="font-black text-lg text-[#075985]">
                        Bedah Kotak Detail Kartu Teknik (Anatomi 4 Bagian)
                      </h4>
                    </div>
                    <div className="grid grid-cols-4 gap-3 text-sm md:text-base text-[#5C3D24] font-medium mt-3">
                      <div className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#CBB59D]">
                        <strong className="block text-sm font-black text-[#3D2614] mb-1">1. HEADER KARTU</strong>
                        Kode ID, Rarity kartu, dan Syarat Babak (Bebas / khusus Pagi/Siang/Sore/Malam).
                      </div>
                      <div className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#CBB59D]">
                        <strong className="block text-sm font-black text-[#92400E] mb-1">2. VITALITAS</strong>
                        Perubahan instan Energi, Joy, dan Stres saat kartu dieksekusi.
                      </div>
                      <div className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#CBB59D]">
                        <strong className="block text-sm font-black text-[#075985] mb-1">3. OUTPUT POIN</strong>
                        Poin Pemahaman (+pt matkul) dan Progres Dasar (+pt tugas aktif).
                      </div>
                      <div className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#CBB59D]">
                        <strong className="block text-sm font-black text-[#6B21A8] mb-1">4. STATUS &amp; EFEK</strong>
                        Efek khusus, status kombo, atau Catatan Sekali Pakai (hanya bisa dipakai 1x per semester).
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Vitalitas, Beban & Karakter */}
              {activeTab === 'vitality' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {/* Energi */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#FDE68A] rounded-2xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-black text-lg text-[#92400E]">⚡ ENERGI (0–10)</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">Tenaga Fisik</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        Dibutuhkan untuk memainkan kartu dan masuk kuliah. Jika 0, kartu berenergi tidak bisa dimainkan. Pulihkan lewat Istirahat Sejenak (+3 Energi) atau Tidur Malam.
                      </p>
                    </div>

                    {/* Joy */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#FECACA] rounded-2xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-black text-lg text-[#991B1B]">★ JOY (0–10)</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]">Semangat Belajar</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <strong>Joy &gt; 7:</strong> Bonus Semangat Diri (kocok ulang otomatis jika dapat nilai huruf rendah). <strong>Joy = 0 selama 4 babak:</strong> Kamu bakal putus asa dan menyerah kuliah!
                      </p>
                    </div>

                    {/* Stres */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#C7D2FE] rounded-2xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-black text-lg text-[#3730A3]">⚠ STRES (0–10)</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#E0E7FF] text-[#3730A3] border border-[#C7D2FE]">Beban Pikiran</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <strong>Stres ≥ 8:</strong> Kecepatan nugas mulai melambat. <strong>Stres = 10:</strong> Pikiran penat maksimal, dan jika bertahan 3 babak tubuhmu bakal tumbang karena kelelahan!
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Beban Mental */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#E9D5FF] rounded-2xl shadow-sm flex items-start gap-3.5">
                      <AlertCircle size={26} className="text-[#6B21A8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-black text-lg text-[#6B21A8]">
                          Beban Mental (Ambang Batas Aman: Maks. 6)
                        </h4>
                        <p className="text-sm md:text-base text-[#5C3D24] font-medium mt-1 leading-relaxed">
                          Dihitung dari seluruh tugas aktif: Kecil (+1), Sedang (+2), Besar (+3), Skripsi (+4). Jika melebihi 6, kartu akan boros energi! Selesaikan tugas untuk menurunkan beban mental.
                        </p>
                      </div>
                    </div>

                    {/* Pop-up Karakter & Buff */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl shadow-sm">
                      <h4 className="font-black text-lg text-[#3D2614]">
                        Profil Karakter &amp; Baki Kondisi Aktif
                      </h4>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium mt-1 leading-relaxed">
                        Klik <strong>Avatar Karakter</strong> di pojok kiri atas untuk melihat Sifat Unik dan Jadwal Skripsi. Baki di sampingnya memuat <strong>Kondisi Positif &amp; Beban Pikiran aktif</strong> (seperti The Zone).
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Laci Tugas, Meja & Nilai */}
              {activeTab === 'tasks' && (
                <div className="space-y-4">
                  {/* Pin Strategi */}
                  <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                    <h4 className="font-black text-lg text-[#075985] mb-2">
                      Laci Tugas [TAB] &amp; Taruh 3 Slot di Meja Belajar
                    </h4>
                    <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                      Mejamu menampung maksimal <strong>3 tugas aktif</strong> sekaligus. Tekan <strong>LACI TUGAS [TAB]</strong> lalu klik <strong>+ TARUH DI MEJA</strong> untuk memasang tugas. Prioritaskan memilih tugas yang tenggat harinya paling mendesak atau yang mata kuliahnya sudah kamu kuasai!
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Pemahaman & Nilai Huruf */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#075985] mb-2">
                        1. Poin Pemahaman Matkul (0–120 pt)
                      </h4>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed mb-3">
                        Pemahaman bersifat permanen per mata kuliah. Semakin tinggi poin saat tugas dikumpulkan, semakin tinggi Nilai Huruf yang didapat:
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center text-sm font-black">
                        <div className="p-2 rounded-lg bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0]">91–120: A (80%)</div>
                        <div className="p-2 rounded-lg bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">71–90: B+ / A-</div>
                        <div className="p-2 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">46–70: B / B-</div>
                        <div className="p-2 rounded-lg bg-[#FFEDD5] text-[#9A3412] border border-[#FED7AA]">26–45: C / C+</div>
                        <div className="p-2 rounded-lg bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]">11–25: D</div>
                        <div className="p-2 rounded-lg bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]">0–10: E</div>
                      </div>
                    </div>

                    {/* Progres & Clutch 85% */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#B45309] mb-2">
                        2. Kemajuan Tugas &amp; Aturan 85% (Kumpul Nekat)
                      </h4>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed mb-2">
                        • <strong>Tugas Reguler:</strong> Wajib mencapai <strong>100%</strong> sebelum batas waktu babak habis agar tidak kedaluwarsa (Nilai E/D).
                      </p>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        • <strong>Khusus Skripsi (Tugas Akhir):</strong> Jika waktu mepet di akhir semester dan progres sudah mencapai <strong>≥ 85%</strong>, kamu bisa menggunakan tombol <strong>ATURAN 85% (KUMPUL NEKAT)</strong> untuk lulus darurat (nilai turun 1 tingkat)!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Alur Main & Cara Lulus */}
              {activeTab === 'mechanics' && (
                <div className="space-y-4">
                  {/* Cara Kerja Kemajuan Tugas */}
                  <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                    <h4 className="font-black text-lg text-[#075985] mb-2">
                      Bagaimana Kecepatan Mengerjakan Tugas Ditentukan?
                    </h4>
                    <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                      <li>
                        • <strong>Poin Pemahaman Mempercepat Kerja:</strong> Semakin tinggi penguasaan materimu (hingga 100 pt), kemajuan tugas yang dihasilkan dari kartu belajarmu meningkat hingga <strong>2x lipat lebih cepat</strong>!
                      </li>
                      <li>
                        • <strong>Stres Tinggi Memperlambat Belajar:</strong> Jika Stres mencapai <strong>≥ 8 poin</strong>, pikiranmu mulai penat dan kecepatan mencicil tugas akan melambat secara signifikan.
                      </li>
                      <li>
                        • <strong>Kondisi Positif:</strong> Keadaan fokus seperti <em>The Zone</em> atau konsentrasi penuh memberi dorongan kemajuan tugas ekstra tanpa menguras energimu.
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Syarat Menang */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#15803D] mb-2 flex items-center gap-2">
                        <CheckCircle2 size={20} />
                        Syarat Mutlak Kelulusan (Menang)
                      </h4>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <li>• <strong>1. Selesaikan 16 Hari:</strong> Bertahan hidup tanpa drop out hingga akhir semester.</li>
                        <li>• <strong>2. Kumpulkan Skripsi:</strong> Wajib selesai (100% atau ≥85% Kumpul Nekat).</li>
                        <li>• <strong>3. IPK Akhir Minimal 2.00:</strong> Nilai rata-rata seluruh mata kuliah wajib di atas batas kelulusan universitas!</li>
                      </ul>
                    </div>

                    {/* Tombol Side Dock */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#3D2614] mb-2">
                        Pintasan 5 Tombol Menu Kanan
                      </h4>
                      <ul className="space-y-1.5 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        <li>• <strong>LACI [TAB]:</strong> Buka daftar tugas, lembar akademik, &amp; taruh tugas di meja.</li>
                        <li>• <strong>KARTU [D]:</strong> Lihat tumpukan ide, catatan tersimpan, &amp; katalog teknik.</li>
                        <li>• <strong>CATATAN [L]:</strong> Buku harian riwayat aksi babak per babak.</li>
                        <li>• <strong>BANTUAN [H]:</strong> Panduan interaktif petunjuk cara bermain.</li>
                        <li>• <strong>JEDA [ESC]:</strong> Pengaturan audio &amp; jeda permainan.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Button (Big & Prominent) */}
            <div className="pt-4 border-t-2 border-[#D4C3A3]/60 flex justify-end">
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="relative overflow-hidden px-10 h-14 bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] text-base font-black rounded-xl flex items-center justify-center cursor-pointer transition-colors shadow-lg flat-sheen"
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
