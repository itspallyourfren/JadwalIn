// src/components/DeskOverlay.tsx - Subtle tactile collectibles placed on top of the study desk
import React from 'react';
import {
  Coffee,
  Feather,
  Mic,
  Camera,
  Headphones,
  Calculator,
  HardHat,
  HeartPulse,
  Sparkles,
  Cpu,
  Ruler,
  FlaskConical,
  GraduationCap,
  ShieldAlert,
  BookMarked,
  Trophy,
} from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { DESK_ITEMS_DATA } from '../data/deskItemsData';

export const DeskOverlay: React.FC = () => {
  const equippedDeskItems = useSettingsStore((s) => s.equippedDeskItems ?? []);

  if (equippedDeskItems.length === 0) return null;

  const equippedDefs = DESK_ITEMS_DATA.filter((i) => equippedDeskItems.includes(i.id));

  const renderItemVisual = (name: string) => {
    const size = 18;
    const cl = 'text-[#3D2614]';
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
    <div className="flex items-center gap-2 select-none pointer-events-none">
      {equippedDefs.map((item, idx) => (
        <div
          key={item.id}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FAF6EE]/90 border border-[#D4C3A3] shadow-xs backdrop-blur-none"
          title={`${item.name} (${item.type})`}
          style={{ transform: `rotate(${idx % 2 === 0 ? '-2deg' : '2deg'})` }}
        >
          <div className="w-6 h-6 rounded-lg bg-[#EADBCE] border border-[#8C6D53]/40 flex items-center justify-center shrink-0">
            {renderItemVisual(item.iconName)}
          </div>
          <span className="text-[11px] font-black text-[#3D2614] truncate max-w-[100px]">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};
