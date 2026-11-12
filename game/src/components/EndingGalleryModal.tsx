// src/components/EndingGalleryModal.tsx - Student Notebook Ending Codex & 10 Endings Showcase
import React from 'react';
import { X, Trophy } from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { EndingCatalogView } from './EndingCatalogView';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { soundManager } from './AudioPlayer';

interface EndingGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EndingGalleryModal: React.FC<EndingGalleryModalProps> = ({ isOpen, onClose }) => {
  const archive = useGameStore((s) => s.archive);
  const locale = useSettingsStore((s) => s.locale);
  if (!isOpen) return null;
  const totalUnlocked = new Set((archive?.completedRuns ?? []).map((r) => r.endingId)).size;

  const getSubTitle = () => {
    switch (locale) {
      case 'zh': return '学生成就百科';
      case 'ja': return '学生実績百科';
      case 'es-MX': return 'ENCICLOPEDIA DE LOGROS ESTUDIANTILES';
      case 'en':
      case 'en-slang': return 'STUDENT ACHIEVEMENT CODEX';
      default: return 'ENSIKLOPEDIA CAPAIAN MAHASISWA';
    }
  };

  const getMainTitle = () => {
    switch (locale) {
      case 'zh': return '10种学期结局画廊';
      case 'ja': return '10通りの学期エンディングギャラリー';
      case 'es-MX': return 'Galería de 10 Finales de Semestre';
      case 'en':
      case 'en-slang': return '10 Semester Endings Gallery';
      default: return 'Galeri 10 Ending Semester';
    }
  };

  const getUnlockedText = () => {
    switch (locale) {
      case 'zh': return `${totalUnlocked}/10 已解锁`;
      case 'ja': return `${totalUnlocked}/10 解放済み`;
      case 'es-MX': return `${totalUnlocked}/10 Desbloqueados`;
      case 'en':
      case 'en-slang': return `${totalUnlocked}/10 Unlocked`;
      default: return `${totalUnlocked}/10 Terbuka`;
    }
  };

  return (
    <ModalBackdrop zIndex="z-[130]" onClose={onClose}>
      <div className="relative w-[1280px] max-w-[95%] h-[880px] max-h-[920px] select-none bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-7 flex flex-col gap-4 text-[#3D2614]">
        <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309]">
              <Trophy size={22} />
            </div>
            <div>
              <span className="text-xs font-black text-[#8C6D53] tracking-wider uppercase">
                {getSubTitle()}
              </span>
              <h2 className="text-2xl font-black text-[#3D2614] mt-0.5 flex items-center gap-2.5">
                <span>{getMainTitle()}</span>
                <span className="text-sm font-extrabold text-[#5C3D24] px-2.5 py-0.5 rounded-lg bg-[#EADBCE] border border-[#CBB59D]">
                  {getUnlockedText()}
                </span>
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playSfx('close');
              onClose();
            }}
            className="p-1.5 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D24] hover:text-[#3D2614] cursor-pointer transition-colors"
          >
            <X size={22} />
          </button>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden">
          <EndingCatalogView />
        </div>
      </div>
    </ModalBackdrop>
  );
};
