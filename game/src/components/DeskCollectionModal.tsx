// src/components/DeskCollectionModal.tsx - Desk Collectibles, Keychains & Stickers Catalog Modal
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  Sparkles,
  Coffee,
  Feather,
  Mic,
  Camera,
  Headphones,
  Calculator,
  HardHat,
  HeartPulse,
  Cpu,
  Ruler,
  FlaskConical,
  GraduationCap,
  ShieldAlert,
  BookMarked,
  Trophy,
  Check,
  Lock,
} from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { getEvaluatedDeskItems } from '../engine/deskItems';
import { soundManager } from './AudioPlayer';

interface DeskCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeskCollectionModal: React.FC<DeskCollectionModalProps> = ({ isOpen, onClose }) => {
  const archive = useGameStore((s) => s.archive);
  const unlockedAchievements = useGameStore((s) => s.archive.unlockedAchievements ?? []);
  const equippedDeskItems = useSettingsStore((s) => s.equippedDeskItems ?? []);
  const equipDeskItem = useSettingsStore((s) => s.equipDeskItem);
  const unequipDeskItem = useSettingsStore((s) => s.unequipDeskItem);

  const [activeTab, setActiveTab] = useState<'ALL' | 'keychain' | 'sticker' | 'trophy'>('ALL');

  if (!isOpen) return null;

  const allItems = getEvaluatedDeskItems(archive, unlockedAchievements);
  const filteredItems = allItems.filter((i) => activeTab === 'ALL' || i.type === activeTab);
  const unlockedCount = allItems.filter((i) => i.isUnlocked).length;

  const renderIcon = (name: string, isUnlocked: boolean) => {
    const size = 26;
    const cl = isUnlocked ? 'text-[#3D2614]' : 'text-[#8C6D53]/40';
    switch (name) {
      case 'Coffee':
        return <Coffee size={size} className={cl} />;
      case 'Feather':
        return <Feather size={size} className={cl} />;
      case 'Mic':
        return <Mic size={size} className={cl} />;
      case 'Camera':
        return <Camera size={size} className={cl} />;
      case 'Headphones':
        return <Headphones size={size} className={cl} />;
      case 'Calculator':
        return <Calculator size={size} className={cl} />;
      case 'HardHat':
        return <HardHat size={size} className={cl} />;
      case 'HeartPulse':
        return <HeartPulse size={size} className={cl} />;
      case 'Sparkles':
        return <Sparkles size={size} className={cl} />;
      case 'Cpu':
        return <Cpu size={size} className={cl} />;
      case 'Ruler':
        return <Ruler size={size} className={cl} />;
      case 'FlaskConical':
        return <FlaskConical size={size} className={cl} />;
      case 'GraduationCap':
        return <GraduationCap size={size} className={cl} />;
      case 'ShieldAlert':
        return <ShieldAlert size={size} className={cl} />;
      case 'BookMarked':
        return <BookMarked size={size} className={cl} />;
      case 'Trophy':
        return <Trophy size={size} className={cl} />;
      default:
        return <Sparkles size={size} className={cl} />;
    }
  };

  return (
    <ModalBackdrop zIndex="z-[110]" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        className="w-[840px] max-h-[85vh] rounded-3xl bg-[#FAF6EE] border-4 border-[#8C6D53] shadow-2xl flex flex-col overflow-hidden text-[#3D2614] select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-5 border-b-2 border-[#D4C3A3] bg-[#F5EFE6]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#EADBCE] border-2 border-[#8C6D53] flex items-center justify-center text-amber-800 shadow-sm">
              <Trophy size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#8C6D53]">
                  KOLEKSI PERNAK-PERNIK
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-black text-amber-900">
                  {unlockedCount} / {allItems.length} TERBUKA
                </span>
              </div>
              <h3 className="text-xl font-black text-[#3D2614] leading-tight">
                Pajangan Meja Belajar &amp; Gantungan Kunci
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playCue('close');
              onClose();
            }}
            className="p-2 rounded-xl bg-[#FAF6EE] hover:bg-[#EADBCE] border border-[#8C6D53]/40 text-[#5C3D24] cursor-pointer transition-colors"
            title="Tutup"
          >
            <X size={22} />
          </button>
        </div>

        {/* Tab Filter */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#D4C3A3] bg-[#FAF6EE]">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'ALL', label: 'SEMUA' },
                { id: 'keychain', label: 'GANTUNGAN KUNCI' },
                { id: 'sticker', label: 'STIKER MEJA' },
                { id: 'trophy', label: 'PLAKAT & TROFI' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  soundManager.playCue('select');
                  setActiveTab(t.id);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black tracking-wider transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#3D2614] text-[#FAF6EE]'
                    : 'bg-[#F5EFE6] text-[#7A583A] hover:bg-[#EADBCE] border border-[#D4C3A3]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-black text-[#8C6D53]">
            Pajangan Aktif: {equippedDeskItems.length} / 3
          </span>
        </div>

        {/* Grid List */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-2 gap-3.5 bg-[#FAF6EE]">
          {filteredItems.map((item) => {
            const isEquipped = equippedDeskItems.includes(item.id);
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                  item.isUnlocked
                    ? isEquipped
                      ? 'bg-amber-50/80 border-amber-600 shadow-md ring-2 ring-amber-400/40'
                      : 'bg-[#FFFDF9] border-[#D4C3A3] hover:border-[#8C6D53] shadow-xs'
                    : 'bg-[#F5EFE6]/70 border-[#D4C3A3]/50 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 ${
                          item.isUnlocked
                            ? 'bg-[#FAF6EE] border-[#8C6D53]'
                            : 'bg-[#EADBCE]/50 border-[#D4C3A3]'
                        }`}
                      >
                        {renderIcon(item.iconName, item.isUnlocked)}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-[#3D2614] leading-snug">
                          {item.name}
                        </h4>
                        <span className="text-[11px] font-bold text-[#8C6D53] block">
                          {item.type === 'keychain'
                            ? 'Gantungan Kunci'
                            : item.type === 'sticker'
                            ? 'Stiker Meja'
                            : 'Trofi Koleksi'}
                        </span>
                      </div>
                    </div>

                    {!item.isUnlocked ? (
                      <span className="p-1.5 rounded-lg bg-[#EADBCE] text-[#8C6D53]" title="Terkunci">
                        <Lock size={15} />
                      </span>
                    ) : isEquipped ? (
                      <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-black tracking-wider uppercase flex items-center gap-1">
                        <Check size={12} />
                        <span>DIPASANG</span>
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs font-medium text-[#5C3D24] leading-relaxed mb-2.5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#D4C3A3]/50 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-[#7A583A] leading-tight">
                    {item.isUnlocked ? 'Terbuka' : item.sourceText}
                  </span>

                  {item.isUnlocked && (
                    <button
                      onClick={() => {
                        soundManager.playCue('select');
                        if (isEquipped) {
                          unequipDeskItem(item.id);
                        } else {
                          equipDeskItem(item.id);
                        }
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer ${
                        isEquipped
                          ? 'bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614]'
                          : 'bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE]'
                      }`}
                    >
                      {isEquipped ? 'Lepas' : 'Pajang di Meja'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="p-3 bg-[#F5EFE6] border-t border-[#D4C3A3] text-center text-xs font-bold text-[#7A583A]">
          Pajang hingga 3 koleksi favoritmu di meja belajar selama semester berlangsung.
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
