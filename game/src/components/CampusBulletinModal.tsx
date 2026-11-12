// src/components/CampusBulletinModal.tsx - Interactive Campus Newspaper & Corkboard Bulletin Modal (Warta Kampus v2.2)
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight,
  Newspaper, Layers, ClipboardList,
  Sparkles, BookOpen, Trophy,
} from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';
import {
  type CardPatchNote,
  type ExpertSpotlight,
  type V21CardGroup,
  type V21NewCardNote,
  type AchievementBulletinHighlight,
} from '../data/patchNotesData';
import { BulletinPageV22 } from './bulletin/BulletinPageV22';
import { BulletinPageV21 } from './bulletin/BulletinPageV21';
import { BulletinPageRelease } from './bulletin/BulletinPageRelease';
import { BulletinPageCards } from './bulletin/BulletinPageCards';
import { BulletinPageApp } from './bulletin/BulletinPageApp';
import { useSettingsStore } from '../store/useSettingsStore';
import { t } from '../engine/i18n';

export type BulletinTab = 'v22' | 'v21' | 'release' | 'cards' | 'app';
export type { CardPatchNote, ExpertSpotlight, V21NewCardNote, AchievementBulletinHighlight, V21CardGroup };

// =========================================================================
// 1A. TRIGGER BUTTON (Kiri Atas Meja Belajar — Bergaya Kliping Koran Mini Ber-Pin)
// =========================================================================
export interface CampusBulletinButtonProps {
  onClick: () => void;
}

export const CampusBulletinButton: React.FC<CampusBulletinButtonProps> = ({ onClick }) => {
  const locale = useSettingsStore((s) => s.locale);

  return (
    <motion.div
      whileHover={{ rotate: -1.5, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="relative group select-none pointer-events-auto"
    >
      {/* Corkboard Backing Shadow */}
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#3D2614] rounded-2xl -z-10 border border-[#5C3D24]" />

      {/* Red Pushpin at Top Center */}
      <div className="absolute -top-2.5 left-6 z-20 w-5 h-5 rounded-full bg-[#DC2626] border-2 border-[#3D2614] shadow-sm flex items-center justify-center pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-[#FCA5A5]" />
      </div>

      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          onClick();
        }}
        className="flex items-center gap-3.5 px-4 pt-3 pb-2.5 rounded-2xl bg-[#FAF6EE] hover:bg-[#FFFDF9] border-2 border-[#3D2614] text-[#3D2614] shadow-md cursor-pointer transition-colors flat-sheen"
      >
        <div className="w-10 h-10 rounded-xl bg-[#3D2614] border-2 border-[#8C6D53] flex items-center justify-center text-[#F5EFE6] shrink-0">
          <Newspaper size={20} />
        </div>
        <div className="flex flex-col text-left pr-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-wider uppercase text-[#3D2614]">
              {t('mainMenu.bulletinTitle', undefined, locale)}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#B91C1C] text-[#FAF6EE] text-xs font-black uppercase tracking-wider">
              {t('mainMenu.bulletinEdition', undefined, locale)}
            </span>
          </div>
          <span className="text-xs font-bold text-[#7A583A] border-t border-dashed border-[#CBB59D] pt-0.5 mt-0.5">
            {t('mainMenu.bulletinSub', undefined, locale)} →
          </span>
        </div>
      </button>
    </motion.div>
  );
};

// =========================================================================
// 1B. FULL POP-UP MODAL (Papan Mading Gabus & Koran Suara Mahasiswa v2.2)
// =========================================================================
export interface CampusBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusBulletinModal: React.FC<CampusBulletinModalProps> = ({
  isOpen,
  onClose,
}) => {
  const locale = useSettingsStore((s) => s.locale);
  const [activeTab, setActiveTab] = useState<BulletinTab>('v22');

  const tabs: { id: BulletinTab; page: string; label: string; sub: string; icon: React.ReactNode }[] = [
    {
      id: 'v22',
      page: locale === 'id' ? 'HAL. 01' : 'P. 01',
      label: locale === 'id' ? 'Edisi 2.2 Baru' : locale === 'ja' ? '新版 2.2' : locale === 'zh' ? '新版 2.2' : locale === 'es-MX' ? 'Nueva Edición 2.2' : 'New Edition 2.2',
      sub: locale === 'id' ? '158 Piagam Capaian' : locale === 'ja' ? '158の実績表彰' : locale === 'zh' ? '158项成就表彰' : locale === 'es-MX' ? '158 Logros' : '158 Achievements',
      icon: <Trophy size={16} />,
    },
    {
      id: 'v21',
      page: locale === 'id' ? 'HAL. 02' : 'P. 02',
      label: locale === 'id' ? 'Pustaka V2.1' : locale === 'ja' ? 'ライブラリ V2.1' : locale === 'zh' ? '牌库 V2.1' : locale === 'es-MX' ? 'Biblioteca V2.1' : 'Library V2.1',
      sub: locale === 'id' ? '20 Kartu & Fallacy' : locale === 'ja' ? '20枚の新カード＆誤謬' : locale === 'zh' ? '20张新卡与谬误' : locale === 'es-MX' ? '20 Cartas y Falacias' : '20 Cards & Fallacies',
      icon: <BookOpen size={16} />,
    },
    {
      id: 'release',
      page: locale === 'id' ? 'HAL. 03' : 'P. 03',
      label: locale === 'id' ? 'Headline 2.0' : locale === 'ja' ? 'ヘッドライン 2.0' : locale === 'zh' ? '头条 2.0' : locale === 'es-MX' ? 'Titulares 2.0' : 'Headline 2.0',
      sub: locale === 'id' ? '6 Mahasiswa Mahir' : locale === 'ja' ? '6名のエキスパート学生' : locale === 'zh' ? '6位进阶专家生' : locale === 'es-MX' ? '6 Estudiantes Expertos' : '6 Expert Students',
      icon: <Sparkles size={16} />,
    },
    {
      id: 'cards',
      page: locale === 'id' ? 'HAL. 04' : 'P. 04',
      label: locale === 'id' ? 'Suplemen Kartu' : locale === 'ja' ? 'カード調整' : locale === 'zh' ? '卡牌平衡' : locale === 'es-MX' ? 'Balance de Cartas' : 'Card Balance',
      sub: locale === 'id' ? '32 Catatan Balancing' : locale === 'ja' ? '32件のバランス調整' : locale === 'zh' ? '32条平衡性说明' : locale === 'es-MX' ? '32 Notas de Balance' : '32 Balance Notes',
      icon: <Layers size={16} />,
    },
    {
      id: 'app',
      page: locale === 'id' ? 'HAL. 05' : 'P. 05',
      label: locale === 'id' ? 'Kupon Aplikasi' : locale === 'ja' ? 'アプリアクセス' : locale === 'zh' ? '应用兑换' : locale === 'es-MX' ? 'Cupones de App' : 'App Coupons',
      sub: 'app.jadwalin.xyz',
      icon: <ClipboardList size={16} />,
    },
  ];

  const currentTabIdx = tabs.findIndex((t) => t.id === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const prevIdx = (currentTabIdx - 1 + tabs.length) % tabs.length;
    setActiveTab(tabs[prevIdx].id);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const nextIdx = (currentTabIdx + 1) % tabs.length;
    setActiveTab(tabs[nextIdx].id);
  };

  const selectTab = (tab: BulletinTab) => {
    soundManager.playSfx('click');
    setActiveTab(tab);
  };

  if (!isOpen) return null;

  return (
    <ModalBackdrop zIndex="z-[105]" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 14, rotate: -0.5 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 14 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[1220px] max-w-[96%] h-[860px] max-h-[890px] bg-[#3D2614] border-4 border-[#241711] rounded-3xl p-4 shadow-2xl z-10 flex flex-col select-none"
      >
        {/* Top Metal Binder Clips on Wooden Frame */}
        <div className="absolute -top-3.5 left-16 z-30 w-12 h-5 rounded-t-lg bg-[#241711] border-2 border-[#8C6D53] flex items-center justify-center pointer-events-none">
          <div className="w-6 h-1.5 rounded-full bg-[#D4C3A3]" />
        </div>
        <div className="absolute -top-3.5 right-24 z-30 w-12 h-5 rounded-t-lg bg-[#241711] border-2 border-[#8C6D53] flex items-center justify-center pointer-events-none">
          <div className="w-6 h-1.5 rounded-full bg-[#D4C3A3]" />
        </div>

        {/* Corkboard Surface Container */}
        <div className="flex-1 bg-[#D8C1A3] border-2 border-[#5C3D24] rounded-2xl p-4 flex flex-col gap-3 overflow-hidden relative">
          {/* NEWSPAPER MASTHEAD BANNER */}
          <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl px-5 py-3 shadow-md shrink-0">
            <div
              className="absolute -top-2.5 left-6 px-3 py-0.5 bg-[#EADBCE] border border-[#8C6D53] text-xs font-black uppercase tracking-widest text-[#5C3D28] -rotate-2 pointer-events-none"
              style={{ clipPath: 'polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)' }}
            >
              {locale === 'id' ? 'MADING RESMI BEM & REKTORAT' :
               locale === 'ja' ? '学長・学生会公認掲示板' :
               locale === 'zh' ? '校务处与学生会官方公告栏' :
               locale === 'es-MX' ? 'TABLÓN OFICIAL DE RECTORÍA Y ALUMNOS' :
               'OFFICIAL RECTORATE & STUDENT COUNCIL BULLETIN'}
            </div>

            <div className="flex items-center justify-between gap-3 border-b-4 border-double border-[#3D2614] pb-2.5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#3D2614] text-[#FAF6EE] border-2 border-[#8C6D53] flex items-center justify-center shrink-0 shadow-xs">
                  <Newspaper size={26} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-widest text-[#B45309]">
                      {locale === 'id' ? '★ SUARA MAHASISWA · HARIAN JADWAL-IN! ★' :
                       locale === 'ja' ? '★ 学生の声 · 日刊 JADWAL-IN! ★' :
                       locale === 'zh' ? '★ 学子之声 · JADWAL-IN! 日报 ★' :
                       locale === 'es-MX' ? '★ VOZ ESTUDIANTIL · DIARIO JADWAL-IN! ★' :
                       '★ STUDENT VOICE · DAILY JADWAL-IN! ★'}
                    </span>
                    <span className="text-xs font-bold text-[#7A583A]">
                      {locale === 'id' ? '| VOL. II · NO. 22 · EDISI PIAGAM PRESTASI MAHASISWA V2.2' :
                       locale === 'ja' ? '| 第II巻 · 第22号 · 学生表彰状エディション V2.2' :
                       locale === 'zh' ? '| 第II卷 · 第22期 · 学生荣誉表彰特刊 V2.2' :
                       locale === 'es-MX' ? '| VOL. II · NO. 22 · EDICIÓN DE LOGROS ESTUDIANTILES V2.2' :
                       '| VOL. II · NO. 22 · STUDENT ACHIEVEMENTS EDITION V2.2'}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-[#3D2614] tracking-tight uppercase leading-none mt-0.5">
                    {locale === 'id' ? 'WARTA & PEMBARUAN KAMPUS' : locale === 'zh' ? '校园新闻与更新' : locale === 'ja' ? '学内報＆アップデート' : locale === 'es-MX' ? 'BOLETÍN Y ACTUALIZACIONES' : 'CAMPUS NEWS & UPDATES'}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center px-3 py-1 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] text-[#B91C1C] shrink-0">
                  <span className="text-xs font-black uppercase tracking-widest leading-none">
                    {locale === 'id' ? 'TERBIT RESMI' : locale === 'zh' ? '正式发布' : locale === 'ja' ? '公式発行' : locale === 'es-MX' ? 'PUBLICACIÓN OFICIAL' : 'OFFICIAL RELEASE'}
                  </span>
                  <span className="text-xs font-extrabold leading-tight">
                    {locale === 'id' ? 'VERSI 2.2 AKTIF' : locale === 'zh' ? '版本 2.2 已激活' : locale === 'ja' ? 'バージョン2.2有効' : locale === 'es-MX' ? 'VERSIÓN 2.2 ACTIVA' : 'VERSION 2.2 ACTIVE'}
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    title={locale === 'id' ? 'Halaman Sebelumnya' : 'Previous Page'}
                    className="w-8 h-8 rounded-lg bg-[#FAF6EE] hover:bg-[#EADBCE] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="px-2 text-xs font-black text-[#3D2614]">
                    {currentTabIdx + 1}/{tabs.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    title={locale === 'id' ? 'Halaman Selanjutnya' : 'Next Page'}
                    className="w-8 h-8 rounded-lg bg-[#FAF6EE] hover:bg-[#EADBCE] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    onClose();
                  }}
                  className="w-10 h-10 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border-2 border-[#241711] flex items-center justify-center cursor-pointer transition-colors"
                  title={locale === 'id' ? 'Tutup Warta' : 'Close Bulletin'}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 pt-2.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectTab(tab.id)}
                    className={`relative flex items-center gap-2.5 px-3 py-2 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-sm -translate-y-0.5'
                        : 'bg-[#F5EFE6] text-[#3D2614] border-[#D4C3A3] hover:bg-[#EADBCE]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="warta-active-pin"
                        className="absolute -top-2 right-3 w-4 h-4 rounded-full bg-[#DC2626] border-2 border-[#FAF6EE] shadow-xs"
                        transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                      />
                    )}
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#8C6D53]'
                          : 'bg-[#EADBCE] text-[#5C3D24] border-[#CBB59D]'
                      }`}
                    >
                      {tab.icon}
                    </div>
                    <div className="min-w-0">
                      <span className={`block text-xs font-black uppercase tracking-wider leading-none ${isActive ? 'text-[#FCD34D]' : 'text-[#8C6D53]'}`}>
                        {tab.page}
                      </span>
                      <span className="block text-sm font-black truncate leading-tight mt-0.5">
                        {tab.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* NEWSPAPER PAGE SHEET BODY */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {activeTab === 'v22' && <BulletinPageV22 key="page-v22" />}
              {activeTab === 'v21' && <BulletinPageV21 key="page-v21" />}
              {activeTab === 'release' && <BulletinPageRelease key="page-release" onSelectTab={selectTab} />}
              {activeTab === 'cards' && <BulletinPageCards key="page-cards" />}
              {activeTab === 'app' && <BulletinPageApp key="page-app" />}
            </AnimatePresence>
          </div>

          <div className="bg-[#3D2614] text-[#FAF6EE] border-2 border-[#241711] rounded-2xl px-4 py-2 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0 flex-1 overflow-hidden">
              <span className="px-2.5 py-0.5 rounded-md bg-[#B91C1C] text-[#FAF6EE] text-xs font-black uppercase tracking-wider shrink-0">
                INFO KAMPUS
              </span>
              <p className="text-xs sm:text-sm font-bold text-[#F5EFE6] truncate">
                {activeTab === 'v22'
                  ? '🏆 Buka Galeri Permainan di Menu Utama untuk menelusuri 158 Piagam Capaian Prestasi Mahasiswa!'
                  : activeTab === 'v21'
                  ? '✨ Buka Galeri Permainan di Menu Utama untuk mencoba Binder Kolektor 63 Kartu Teknik & Logical Fallacy!'
                  : activeTab === 'release'
                  ? '📢 Selesaikan semester dengan mahasiswa Reguler untuk membuka tantangan 6 mahasiswa Mode Mahir!'
                  : activeTab === 'cards'
                  ? '🃏 Tips Deck: Gunakan fitur Cari di kanan atas untuk menemukan perubahan kartu andalanmu secara cepat!'
                  : '🚀 Kunjungi app.jadwalin.xyz kapan saja untuk menyusun jadwal kuliah dan mencicil tugas harianmu!'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                onClose();
              }}
              className="px-4 py-1.5 rounded-xl bg-[#FAF6EE] hover:bg-[#EADBCE] text-[#3D2614] text-xs font-black uppercase tracking-wider cursor-pointer transition-colors shrink-0"
            >
              Tutup Koran
            </button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
