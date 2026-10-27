// src/components/HazardBlunderModal.tsx - Fatal Blunder Safety Net Modal
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, RotateCcw, AlertTriangle } from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';

export interface HazardBlunderModalProps {
  isOpen: boolean;
  crisisType: 'BURNOUT' | 'APATHY';
  onCancel: () => void;
  onConfirm: () => void;
}

export const HazardBlunderModal: React.FC<HazardBlunderModalProps> = ({
  isOpen,
  crisisType,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const isBurnout = crisisType === 'BURNOUT';

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onCancel} zIndex="z-50">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="w-[500px] max-w-[94vw] bg-[#FAF6EE] border-4 border-[#991B1B] rounded-3xl p-6 text-center shadow-2xl text-[#3D2614] select-none"
        >
          {/* Danger Emblem */}
          <div className="w-14 h-14 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-700 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <AlertOctagon size={32} />
          </div>

          {/* Heading */}
          <h3 className="text-xl font-black text-[#991B1B] tracking-wide mb-1 uppercase">
            Tunggu! Yakin Tetap Eksekusi?
          </h3>
          <p className="text-xs font-black uppercase text-[#8C6D52] mb-3">
            {isBurnout
              ? 'Peringatan Bahaya Kolaps Fisik & Mental'
              : 'Peringatan Bahaya Drop Out Rektorat'}
          </p>

          {/* Explanation in student-friendly tone */}
          <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#D4C3A3] text-left text-xs text-[#5C3D24] leading-relaxed mb-5">
            {isBurnout ? (
              <p>
                Aksi yang kamu pilih <strong>tidak menurunkan Stres</strong>. Karena Stres sudah berada di angka 10 selama 2 babak berturut-turut, menyelesaikan babak ini akan langsung memicu{' '}
                <strong className="text-rose-800">GAME OVER: Burnout Breakdown (END_07)</strong>!
              </p>
            ) : (
              <p>
                Aksi yang kamu pilih <strong>tidak memulihkan Joy</strong>. Karena Joy sudah berada di angka 0 selama 3 babak berturut-turut, menyelesaikan babak ini akan langsung memicu{' '}
                <strong className="text-rose-800">GAME OVER: Apathy Drop-Out (END_08)</strong>!
              </p>
            )}
            <div className="mt-3 pt-2.5 border-t border-[#D4C3A3]/60 flex items-center gap-2 text-emerald-800 font-bold">
              <span>💡</span>
              <span>
                {isBurnout
                  ? 'Gunakan tombol Istirahat (-2 Stres) atau kartu penenang bertanda ✨ PENYELAMAT.'
                  : 'Gunakan kartu pemulih Joy bertanda ✨ PENYELAMAT.'}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 px-4 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-black text-xs cursor-pointer shadow-sm transition-all flex items-center justify-center gap-2 flat-sheen"
            >
              <RotateCcw size={15} />
              <span>◀ Batal & Pilih Penyelamat</span>
            </button>
            <button
              onClick={onConfirm}
              className="py-3 px-4 rounded-xl border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-black text-xs cursor-pointer transition-all flex items-center gap-1.5"
            >
              <AlertTriangle size={15} />
              <span>Tetap Lanjut</span>
            </button>
          </div>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
