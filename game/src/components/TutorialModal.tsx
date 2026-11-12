// src/components/TutorialModal.tsx - Academic Quick Guide Modal with Large, Punchy Typography
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, Zap, Award, Flame, AlertCircle, X, CheckCircle2 } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { useSettingsStore } from '../store/useSettingsStore';
import { ACADEMIC_GUIDE_DATA } from '../data/locales/tutorialGuideData';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'overview' | 'vitality' | 'tasks' | 'mechanics';

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const locale = useSettingsStore((s) => s.locale);
  const guide = ACADEMIC_GUIDE_DATA[locale] ?? ACADEMIC_GUIDE_DATA.id;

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
          className="w-[1200px] max-w-[95%] max-h-[900px]"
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
                    {guide.headerTitle}
                  </h3>
                  <p className="text-sm md:text-base text-[#7A583A] font-bold mt-1">
                    {guide.headerDesc}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#FEE2E2] text-[#7A583A] hover:text-[#991B1B] border-2 border-[#D4C3A3] hover:border-[#FECACA] transition-colors cursor-pointer"
                title={guide.closeTooltip}
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Tabs (Big & Punchy) */}
            <div className="flex gap-3 my-4 border-b-2 border-[#D4C3A3]/60 pb-3 overflow-x-auto">
              {[
                { id: 'overview', label: guide.tabs.overview, icon: Calendar },
                { id: 'vitality', label: guide.tabs.vitality, icon: Zap },
                { id: 'tasks', label: guide.tabs.tasks, icon: Award },
                { id: 'mechanics', label: guide.tabs.mechanics, icon: Flame },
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
                          {guide.timeTitle}
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.timeBullets.map((b, idx) => (
                          <li key={idx}>• {b}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Kuliah Wajib */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-3 h-3 rounded-full bg-[#991B1B]" />
                        <h4 className="font-black text-lg text-[#991B1B]">
                          {guide.lectureTitle}
                        </h4>
                      </div>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.lectureBullets.map((b, idx) => (
                          <li key={idx}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bedah Kotak Detail Kartu */}
                  <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-3 rounded-full bg-[#075985]" />
                      <h4 className="font-black text-lg text-[#075985]">
                        {guide.anatomyTitle}
                      </h4>
                    </div>
                    <div className="grid grid-cols-4 gap-3 text-sm md:text-base text-[#5C3D24] font-medium mt-3">
                      {guide.anatomyCards.map((card, idx) => (
                        <div key={idx} className="p-3.5 bg-[#F5EFE6] rounded-xl border border-[#CBB59D]">
                          <strong className="block text-sm font-black text-[#3D2614] mb-1">{card.title}</strong>
                          {card.desc}
                        </div>
                      ))}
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
                        <h4 className="font-black text-lg text-[#92400E]">{guide.energyTitle}</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">{guide.energyBadge}</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.energyDesc}
                      </p>
                    </div>

                    {/* Joy */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#FECACA] rounded-2xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-black text-lg text-[#991B1B]">{guide.joyTitle}</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]">{guide.joyBadge}</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.joyDesc}
                      </p>
                    </div>

                    {/* Stres */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#C7D2FE] rounded-2xl shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-black text-lg text-[#3730A3]">{guide.stressTitle}</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-black bg-[#E0E7FF] text-[#3730A3] border border-[#C7D2FE]">{guide.stressBadge}</span>
                      </div>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.stressDesc}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Beban Mental */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#E9D5FF] rounded-2xl shadow-sm flex items-start gap-3.5">
                      <AlertCircle size={26} className="text-[#6B21A8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-black text-lg text-[#6B21A8]">
                          {guide.burdenTitle}
                        </h4>
                        <p className="text-sm md:text-base text-[#5C3D24] font-medium mt-1 leading-relaxed">
                          {guide.burdenDesc}
                        </p>
                      </div>
                    </div>

                    {/* Pop-up Karakter & Buff */}
                    <div className="p-5 bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl shadow-sm">
                      <h4 className="font-black text-lg text-[#3D2614]">
                        {guide.characterTitle}
                      </h4>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium mt-1 leading-relaxed">
                        {guide.characterDesc}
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
                      {guide.drawerTitle}
                    </h4>
                    <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                      {guide.drawerDesc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Pemahaman & Nilai Huruf */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#075985] mb-2">
                        {guide.understandingTitle}
                      </h4>
                      <p className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed mb-3">
                        {guide.understandingDesc}
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center text-sm font-black">
                        {guide.grades.map((gr, idx) => {
                          const colors = [
                            'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
                            'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]',
                            'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
                            'bg-[#FFEDD5] text-[#9A3412] border-[#FED7AA]',
                            'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]',
                            'bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]',
                          ];
                          return (
                            <div key={idx} className={`p-2 rounded-lg border ${colors[idx % colors.length]}`}>
                              {gr}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Progres & Clutch 85% */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#B45309] mb-2">
                        {guide.progressTitle}
                      </h4>
                      {guide.progressBullets.map((b, idx) => (
                        <p key={idx} className="text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed mb-2">
                          • {b}
                        </p>
                      ))}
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
                      {guide.mechanicsTitle}
                    </h4>
                    <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                      {guide.mechanicsBullets.map((b, idx) => (
                        <li key={idx}>• {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Syarat Menang */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#15803D] mb-2 flex items-center gap-2">
                        <CheckCircle2 size={20} />
                        {guide.winTitle}
                      </h4>
                      <ul className="space-y-2 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.winBullets.map((b, idx) => (
                          <li key={idx}>• {b}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Tombol Side Dock */}
                    <div className="p-5 bg-[#FAF6EE] rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                      <h4 className="font-black text-lg text-[#3D2614] mb-2">
                        {guide.dockTitle}
                      </h4>
                      <ul className="space-y-1.5 text-sm md:text-base text-[#5C3D24] font-medium leading-relaxed">
                        {guide.dockBullets.map((b, idx) => (
                          <li key={idx}>• {b}</li>
                        ))}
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
                {guide.readyBtn}
              </button>
            </div>
          </GlassPanel>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
