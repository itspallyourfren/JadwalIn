// src/data/deskItemsData.ts - Unlockable Keychains, Stickers, and Desk Collectibles
import type { CharacterId, EndingId, AchievementId } from './types';

export type DeskItemType = 'keychain' | 'sticker' | 'trophy';

export interface DeskItemDefinition {
  id: string;
  name: string;
  type: DeskItemType;
  description: string;
  sourceText: string;
  // Unlock condition
  requiredCharacterId?: CharacterId;
  requiredEndingId?: EndingId;
  requiredAchievementId?: AchievementId;
  requiredRunsCount?: number;
  iconName: string; // Lucide icon or visual badge
}

export const DESK_ITEMS_DATA: DeskItemDefinition[] = [
  // 1. Character Keychains (Unlocked by winning a run or completing a run with that character)
  {
    id: 'keychain_raden',
    name: 'Gantungan Kunci Kopi Raden',
    type: 'keychain',
    description: 'Miniatur cangkir kopi hitam kesayangan Raden dengan aroma semangat pagi.',
    sourceText: 'Selesaikan 1 semester bersama Raden',
    requiredCharacterId: 'CHR-01',
    iconName: 'Coffee',
  },
  {
    id: 'keychain_nirmala',
    name: 'Gantungan Kunci Origami Nirmala',
    type: 'keychain',
    description: 'Lipatan bangau kertas rapi simbol ketenangan dan ketelitian Nirmala.',
    sourceText: 'Selesaikan 1 semester bersama Nirmala',
    requiredCharacterId: 'CHR-02',
    iconName: 'Feather',
  },
  {
    id: 'keychain_celyn',
    name: 'Gantungan Kunci Mikrofon Celyn',
    type: 'keychain',
    description: 'Miniatur mikrofon panggung dan gantungan kaset pita retro kesukaan Celyn.',
    sourceText: 'Selesaikan 1 semester bersama Celyn',
    requiredCharacterId: 'CHR-03',
    iconName: 'Mic',
  },
  {
    id: 'keychain_fabian',
    name: 'Gantungan Kunci Kamera Fabian',
    type: 'keychain',
    description: 'Kamera saku vintage mini dengan lensa fokus tajam ala fotografer kampus.',
    sourceText: 'Selesaikan 1 semester bersama Fabian',
    requiredCharacterId: 'CHR-04',
    iconName: 'Camera',
  },
  {
    id: 'keychain_divan',
    name: 'Gantungan Kunci Headset Divan',
    type: 'keychain',
    description: 'Headset gaming mini dengan stiker tim esports favorit Divan.',
    sourceText: 'Selesaikan 1 semester bersama Divan',
    requiredCharacterId: 'CHR-05',
    iconName: 'Headphones',
  },
  {
    id: 'keychain_sheva',
    name: 'Gantungan Kunci Kalkulator Sheva',
    type: 'keychain',
    description: 'Kalkulator saintifik mini dengan gantungan ganteng penuh rumus rumit.',
    sourceText: 'Selesaikan 1 semester bersama Sheva',
    requiredCharacterId: 'CHR-06',
    iconName: 'Calculator',
  },
  {
    id: 'keychain_bhumi',
    name: 'Gantungan Kunci Helm Proyek Bhumi',
    type: 'keychain',
    description: 'Helm proyek kuning kokoh mini lambang ketahanan mental tiada tara.',
    sourceText: 'Selesaikan 1 semester bersama Bhumi',
    requiredCharacterId: 'CHR-07',
    iconName: 'HardHat',
  },
  {
    id: 'keychain_mahika',
    name: 'Gantungan Kunci Stetoskop Mahika',
    type: 'keychain',
    description: 'Stetoskop medis mini lambang dedikasi dan pengabdian tanpa lelah.',
    sourceText: 'Selesaikan 1 semester bersama Mahika',
    requiredCharacterId: 'CHR-08',
    iconName: 'HeartPulse',
  },
  {
    id: 'keychain_rendra',
    name: 'Gantungan Kunci Kartu Tarot Rendra',
    type: 'keychain',
    description: 'Plat kuningan kecil berukir kartu The Magician penuntun takdir.',
    sourceText: 'Selesaikan 1 semester bersama Rendra',
    requiredCharacterId: 'CHR-09',
    iconName: 'Sparkles',
  },
  {
    id: 'keychain_rasheed',
    name: 'Gantungan Kunci Chip Silicon Rasheed',
    type: 'keychain',
    description: 'Replika wafer chip prosesor AI dengan aksen sirkuit menyala lembut.',
    sourceText: 'Selesaikan 1 semester bersama Rasheed',
    requiredCharacterId: 'CHR-10',
    iconName: 'Cpu',
  },
  {
    id: 'keychain_nindya',
    name: 'Gantungan Kunci Penggaris Segitiga Nindya',
    type: 'keychain',
    description: 'Penggaris arsitek akrilik mini lambang presisi sketsa studio maket.',
    sourceText: 'Selesaikan 1 semester bersama Nindya',
    requiredCharacterId: 'CHR-11',
    iconName: 'Ruler',
  },
  {
    id: 'keychain_pia',
    name: 'Gantungan Kunci Tabung Reaksi Pia',
    type: 'keychain',
    description: 'Tabung kimia mini dengan larutan warna-warni yang berkilau di bawah lampu meja.',
    sourceText: 'Selesaikan 1 semester bersama Pia',
    requiredCharacterId: 'CHR-12',
    iconName: 'FlaskConical',
  },

  // 2. Ending Stickers (Stiker Meja)
  {
    id: 'sticker_ending_cumlaude',
    name: 'Stiker Toga Emas Kehormatan',
    type: 'sticker',
    description: 'Stiker vinil emas mengilap bertuliskan Lulusan Terbaik Cum Laude.',
    sourceText: 'Raih kelulusan dengan predikat memuaskan (Ending 1 atau Ending 2)',
    requiredEndingId: 'END_01',
    iconName: 'GraduationCap',
  },
  {
    id: 'sticker_ending_survivor',
    name: 'Stiker Bertahan Hidup',
    type: 'sticker',
    description: 'Stiker emblem bertuliskan "Yang Penting Lulus!" dengan bekas lipatan heroik.',
    sourceText: 'Selesaikan semester dalam kondisi apa pun (Ending 3 s.d. Ending 6)',
    requiredEndingId: 'END_03',
    iconName: 'ShieldAlert',
  },

  // 3. Special Trophies
  {
    id: 'trophy_perdana',
    name: 'Buku Catatan Perdana',
    type: 'trophy',
    description: 'Buku catatan bersampul kulit pertama yang menemani langkah awalmu di kampus.',
    sourceText: 'Selesaikan minimal 1 run semester penuh',
    requiredRunsCount: 1,
    iconName: 'BookMarked',
  },
  {
    id: 'trophy_alumni',
    name: 'Plakat Alumni Teladan',
    type: 'trophy',
    description: 'Plakat kayu jati berukir nama kampus untuk mahasiswa yang telah melalui 5 semester.',
    sourceText: 'Selesaikan minimal 5 run semester',
    requiredRunsCount: 5,
    iconName: 'Trophy',
  },
];
