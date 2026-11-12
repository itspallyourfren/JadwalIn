// src/components/ConditionTray.tsx - Clean Vector Icon Active Status Tray with GlassPanel Tooltips
import React, { useState } from 'react';
import {
  Zap,
  Flame,
  Sun,
  Moon,
  Clock,
  Snowflake,
  Brain,
  Sparkles,
  AlertTriangle,
  AlertOctagon,
  Bot,
  Scale,
  Crown,
  FlaskConical,
  type LucideIcon,
} from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { t } from '../engine/i18n';
import type { ActiveRunState, ConditionState } from '../data/types';
import { EVENT_CONDITION_DISPLAY, getEventConditionDisplay } from '../engine/campusEvent';
import { getCourtVariantInfo, REACTION_DEFINITIONS } from '../engine/expertMechanics';

interface ConditionTrayProps {
  conditions: ConditionState[];
  characterId: string;
  mentalBurden: number;
  stress?: number;
  burnoutStreak?: number;
  joy?: number;
  apathyStreak?: number;
  run?: ActiveRunState;
}

export interface ConditionMeta {
  title: string;
  desc: string;
  type: 'BUFF' | 'DEBUFF' | 'SPECIAL';
  icon: LucideIcon;
  colorClass: string;
}

const CONDITION_META: Record<string, ConditionMeta> = {
  theZone: {
    title: 'The Zone',
    desc: 'Semangat lagi di puncak (Joy >= 9): Setiap kartu belajar memberi bonus +4 Progres dan hemat 1 Energi (otomatis hilang jika Joy turun di bawah 9).',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
  },
  adrenalineRush: {
    title: 'Adrenaline Rush',
    desc: 'Kebut tenggat di malam hari: Progres pengerjaan tugas meningkat 2x lipat dan bebas kantuk malam ini, tetapi besok Pagi Stres naik +4 dan Energi sisa 1.',
    type: 'BUFF',
    icon: Flame,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  calmNoon: {
    title: 'Calm Noon',
    desc: 'Rehat sore yang menenangkan sehabis belajar siang: Saat memasuki babak Malam, setiap aksi belajarmu otomatis menyumbang bonus +6 Progres ke 2 tugas aktif secara acak.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_calm_noon: {
    title: 'Calm Noon',
    desc: 'Rehat sore yang menenangkan sehabis belajar siang: Saat memasuki babak Malam, setiap aksi belajarmu otomatis menyumbang bonus +6 Progres ke 2 tugas aktif secara acak.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  chronicBurnout: {
    title: 'Kelelahan Akut',
    desc: 'Pikiran dan energimu terkuras habis akibat stres berlebih. Jika dibiarkan sampai 3 babak, tubuhmu bakal tumbang karena kelelahan.',
    type: 'DEBUFF',
    icon: Flame,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  sleepDebt: {
    title: 'Sleep Debt (Kurang Tidur)',
    desc: 'Kebablasan bangun akibat begadang 3 malam berturut-turut: Kamu otomatis melewatkan 1 babak Pagi.',
    type: 'DEBUFF',
    icon: Moon,
    colorClass: 'text-stone-800 border-stone-400 bg-stone-200',
  },
  taskFreeze: {
    title: 'Task Freeze (Kewalahan Tugas)',
    desc: 'Pikiran buntu karena Joy habis (0) atau lebih dari 3 tugas mepet tenggat: Pemulihan Joy saat Istirahat Sejenak berkurang setengah (minimal +1) sampai Joy kembali ke angka 3.',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  overCapMastery: {
    title: 'Penguasaan Materi Mendalam',
    desc: 'Pemahaman mata kuliah menembus 101%–120%: Menjamin nilai tugas berada di rentang A- atau A (dijamin A mutlak jika mencapai 120%).',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  in_a_mood: {
    title: 'In A Mood',
    desc: 'Suasana hati lagi pas (Nirmala): Bonus +15% Progres dan +15% Poin Pemahaman pada babak ini.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
  },
  debuff_doomscrolling: {
    title: 'Doomscrolling',
    desc: 'Terdistraksi linimasa medsos: Perolehan Poin Pemahaman saat belajar berkurang 20%.',
    type: 'DEBUFF',
    icon: AlertTriangle,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_late_hangout: {
    title: 'Begadang Nongkrong',
    desc: 'Kurang tidur karena nongkrong larut malam: Kartu belajar menguras Energi 2x lipat lebih banyak.',
    type: 'DEBUFF',
    icon: Moon,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_binge_watch: {
    title: 'Lelah Maraton Serial',
    desc: 'Mata lelah sehabis nonton maraton: Setiap kartu belajar menguras ekstra 1 Energi.',
    type: 'DEBUFF',
    icon: AlertTriangle,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_food_coma: {
    title: 'Food Coma (Kekenyangan)',
    desc: 'Kantuk berat sehabis makan kenyang: Progres pengerjaan tugas berkurang 15%.',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  buff_conscious: {
    title: 'Conscious',
    desc: 'Adaptasi fokus terarah (Stres < 3): Perolehan Poin Pemahaman materi belajar naik +15% hingga akhir hari.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_subconscious: {
    title: 'Subconscious',
    desc: 'Katarsis mental total (Stres = 0): Seluruh perolehan Progres dan Poin Pemahaman meningkat +20% hingga akhir hari.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_temptation_bundling: {
    title: 'Temptation Bundling',
    desc: 'Belajar sambil menikmati hiburan favorit: Selama efek ini aktif, semangatmu (Joy) tidak akan berkurang saat memakai kartu belajar yang menguras Joy.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_135_rule: {
    title: 'Aturan 1-3-5 (Rehat 2x Lipat)',
    desc: 'Jadwal kerja sudah tertata rapi: Saat kamu mengambil Istirahat Sejenak berikutnya, pemulihan Energi menjadi 2x lipat lebih besar (Joy dan Stres normal).',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_time_blocking: {
    title: 'Time Blocking',
    desc: 'Jadwal fokus terkunci rapat: Progres pengerjaan tugas meningkat +25% dan hemat 1 Energi per kartu, tetapi pemulihan saat Istirahat Sejenak berkurang 25%.',
    type: 'SPECIAL',
    icon: Clock,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_woop: {
    title: 'Perisai Mental WOOP',
    desc: 'Kendala belajar sudah diantisipasi: Jika kamu memakai kartu atau menghadapi kejadian yang menaikkan banyak Stres, kenaikan Stres ditahan maksimal hanya +1 poin.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
  },
  buff_premortem: {
    title: 'Simulasi Pre-Mortem',
    desc: 'Skenario terburuk sudah diantisipasi: Progres dan Poin Pemahaman naik 1.75x lipat (+75%), sementara Stres dikunci aman di angka 9 (kebal bahaya Burnout).',
    type: 'SPECIAL',
    icon: Flame,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_feynman: {
    title: 'Feynman Technique',
    desc: 'Menjelaskan ulang materi dengan bahasa sederhana: Perolehan Poin Pemahaman dari kartu belajar meningkat +25%.',
    type: 'BUFF',
    icon: Brain,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_leitner: {
    title: 'Sistem Kotak Leitner',
    desc: 'Hafalan kartu catatan terstruktur: Perolehan Poin Pemahaman dari kartu belajar meningkat +15%.',
    type: 'BUFF',
    icon: Brain,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_blurting: {
    title: 'Metode Blurting',
    desc: 'Menuangkan isi ingatan ke kertas: Setiap kali kartu belajarmu menghasilkan Poin Pemahaman, seluruh tugas aktif lain juga mendapat cipratan Progres sebesar 4x poin pemahaman tersebut.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
  },
  buff_interleaving: {
    title: 'Rotasi Materi (Interleaving)',
    desc: 'Belajar bersilangan antar-mata kuliah: Setiap kali berganti mengerjakan tugas dari mata kuliah berbeda, kamu mendapat bonus +15 Pemahaman dan +10 Progres (meningkat +5 di setiap pergantian berikutnya).',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
  },
  buff_mind_mapping: {
    title: 'Mind Mapping',
    desc: 'Peta konsep terhubung rapi di kepala: Seluruh kartu belajar yang menghasilkan progres tugas mendapat bonus tambahan +33% Progres.',
    type: 'BUFF',
    icon: Brain,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_side_hustle: {
    title: 'Manajemen Side Hustle',
    desc: 'Terbiasa mengatur proyek sampingan: Beban pikiran dari tumpukan tugas di meja berkurang 1 poin (-1 Beban Mental) selama efek ini aktif.',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_eisenhower: {
    title: 'Eisenhower Matrix',
    desc: 'Prioritas tugas penting-mendesak sudah jelas: Setiap kartu belajar yang menambah progres pengerjaan tugas mendapat bonus tambahan +8 Progres.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_ivy_lee: {
    title: 'Metode Ivy Lee (Prioritas Pagi)',
    desc: 'Daftar prioritas esok hari sudah disiapkan malam ini: Pada babak Pagi berikutnya, kartu belajar atau hadir kuliah hemat 50% Energi dan mendapat bonus +10 Progres.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_flow_state: {
    title: 'Flow State (Fokus Mengalir)',
    desc: 'Pikiran menyatu penuh dengan tugas: Selama 2 babak ke depan, segala kenaikan Stres dari kartu belajar maupun kejadian kampus dibatalkan sepenuhnya (0 tambahan Stres).',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
  },
  buff_deep_sleep: {
    title: 'Tidur Malam Berkualitas',
    desc: 'Tubuh pulih maksimal sehabis tidur nyenyak: Setiap kali mengambil Istirahat Sejenak, pemulihan Energi dan penurunan Stres meningkat 1.5x lipat.',
    type: 'BUFF',
    icon: Moon,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_sleep_clarity: {
    title: 'Pikiran Jernih (Konsolidasi Tidur)',
    desc: 'Otak segar sehabis tidur nyenyak berkualitas: Total Beban Mental dikunci menjadi 1 berapapun banyaknya tugas aktif di mejamu.',
    type: 'BUFF',
    icon: Moon,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  buff_novel_reading: {
    title: 'Pikiran Segar (Sehabis Baca Novel)',
    desc: 'Imajinasi dan fokus kembali rileks: Perolehan Poin Pemahaman dari kartu belajar meningkat +10%.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  code_blue: {
    title: 'Darurat Medis: CODE BLUE',
    desc: 'Kondisi kolaps klinis! Energi dan Joy terkunci di angka 1, serta Stres bertambah +1 tiap babak. Segera mainkan kartu Revival saat muncul di tangan.',
    type: 'DEBUFF',
    icon: AlertOctagon,
    colorClass: 'text-rose-900 border-rose-600 bg-rose-100',
  },
  overwhelmed: {
    title: 'Overwhelmed (Kewalahan Adaptasi)',
    desc: 'Sistem adaptasi mental macet: Kartu Adapt terkunci, Cadangan Energi hangus, dan perolehan Progres serta Pemahaman berkurang 50%.',
    type: 'DEBUFF',
    icon: Brain,
    colorClass: 'text-purple-900 border-purple-500 bg-purple-100',
  },
};

export const resolveConditionMeta = (c: ConditionState, locale: string = 'id'): { meta: ConditionMeta; badgeCount: number } => {
  if (c.key === 'habit_stacking_count') {
    const count = Math.max(1, parseInt(c.name.match(/\d+/)?.[0] ?? '1', 10));
    const currentBonus = count >= 2 ? (count - 1) * 6 : 0;
    const nextBonus = count * 6;
    return {
      badgeCount: count,
      meta: {
        title: `Habit Stacking (Rantai Kebiasaan x${count})`,
        desc: `Kebiasaan kecil yang terus ditumpuk secara konsisten! Kartu Habit Stacking telah kamu pakai ${count} kali (+${currentBonus} Progres terakhir). Pemakaian berikutnya akan langsung memberi bonus +${nextBonus} Progres!`,
        type: 'BUFF',
        icon: Sparkles,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    };
  }

  if (c.key === 'seinfeld_streak') {
    const streak = Math.max(1, parseInt(c.name.match(/x(\d+)/)?.[1] ?? c.name.match(/\d+/)?.[0] ?? '1', 10));
    const nextStreak = streak + 1;
    const nextBonusText = `+${8 + nextStreak * 2} Progres`;
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : streak,
      meta: {
        title: `Rantai Konsistensi Seinfeld (x${streak})`,
        desc: `Jangan putus rantai belajarmu! Kartu Seinfeld Strategy dijamin muncul lagi di tanganmu babak berikutnya. Jika dipakai beruntun (x${nextStreak}), kamu mendapat total ${nextBonusText}!`,
        type: 'BUFF',
        icon: Flame,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    };
  }

  if (c.key === 'leitner_box_count') {
    const box = Math.max(1, Math.min(3, parseInt(c.name.match(/(\d+)/)?.[1] ?? '1', 10)));
    const nextBox = Math.min(3, box + 1);
    const nextBoxReward =
      nextBox === 2
        ? '+15 Pemahaman & +1 Joy'
        : '+20 Pemahaman, +2 Joy, dan -1 Stres';
    return {
      badgeCount: box,
      meta: {
        title: `Sistem Leitner (Kotak ${box}/3)`,
        desc: `Kartu catatanmu sudah naik ke Kotak ${box} dari 3 tingkat penguasaan. Saat kamu memakai kartu Leitner System lagi, tingkatnya naik ke Kotak ${nextBox} (${nextBoxReward}).`,
        type: 'BUFF',
        icon: Brain,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    };
  }

  if (c.key === 'interleaving_switch_count') {
    const switches = Math.max(1, parseInt(c.name.match(/x(\d+)/)?.[1] ?? '1', 10));
    const nextBonusUnd = 15 + switches * 5;
    const nextBonusProg = 10 + switches * 5;
    return {
      badgeCount: switches,
      meta: {
        title: `Rotasi Interleaving (Pergantian x${switches})`,
        desc: `Kamu telah berganti mata kuliah sebanyak ${switches} kali saat Interleaving aktif! Pergantian matkul berikutnya akan memberi bonus bertingkat +${nextBonusUnd} Pemahaman dan +${nextBonusProg} Progres!`,
        type: 'BUFF',
        icon: Sparkles,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    };
  }

  if (EVENT_CONDITION_DISPLAY[c.key]) {
    const evt = getEventConditionDisplay(c.key, locale);
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
      meta: {
        title: locale === 'id' ? `Efek Kejadian Kampus: ${evt.title}` : `Campus Event: ${evt.title}`,
        desc: evt.desc,
        type: evt.type,
        icon: evt.type === 'DEBUFF' ? AlertTriangle : evt.type === 'SPECIAL' ? Clock : Sparkles,
        colorClass:
          evt.type === 'DEBUFF'
            ? 'text-rose-900 border-rose-400 bg-rose-100'
            : evt.type === 'SPECIAL'
            ? 'text-amber-900 border-amber-400 bg-amber-100'
            : 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    };
  }

  if (CONDITION_META[c.key]) {
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
      meta: CONDITION_META[c.key],
    };
  }

  const parenMatch = c.name.match(/^([^(]+)\(([^)]+)\)/);
  const cleanTitle = parenMatch ? parenMatch[1].trim() : c.name;
  const detailHint = parenMatch ? parenMatch[2].trim() : '';

  return {
    badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
    meta: {
      title: cleanTitle,
      desc: detailHint
        ? `Kondisi aktif pada karakter: ${detailHint}.`
        : `Kondisi "${cleanTitle}" sedang aktif memengaruhi aktivitas belajarmu.`,
      type: c.key.startsWith('debuff_') ? 'DEBUFF' : 'BUFF',
      icon: c.key.startsWith('debuff_') ? AlertTriangle : Sparkles,
      colorClass: c.key.startsWith('debuff_')
        ? 'text-rose-900 border-rose-400 bg-rose-100'
        : 'text-[var(--color-ink)] border-[var(--color-coffee-roast)]/40 bg-[var(--color-paper-card)]',
    },
  };
};

export const ConditionTray: React.FC<ConditionTrayProps> = ({
  conditions,
  characterId,
  mentalBurden,
  stress = 0,
  burnoutStreak = 0,
  joy = 10,
  apathyStreak = 0,
  run,
}) => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const locale = useSettingsStore((s) => s.locale);

  const items = [
    ...conditions.map((c) => {
      const { meta, badgeCount } = resolveConditionMeta(c, locale);
      const titleKey = `conditions.${c.key}Title`;
      const descKey = `conditions.${c.key}Desc`;
      const locTitle = t(titleKey as any, undefined, locale);
      const locDesc = t(descKey as any, undefined, locale);
      return {
        key: c.key,
        name: locTitle !== titleKey ? locTitle : c.name,
        turns: badgeCount,
        meta: {
          ...meta,
          title: locTitle !== titleKey ? locTitle : meta.title,
          desc: locDesc !== descKey ? locDesc : meta.desc,
        },
      };
    }),
  ];

  if (stress >= 10) {
    items.push({
      key: 'hazard_burnout',
      name: locale === 'id' ? 'Pikiran Tertekan' : 'Critical Stress',
      turns: 0,
      meta: {
        title: locale === 'id'
          ? `Pikiran Tertekan [Babak ${burnoutStreak + 1}/3]`
          : `Critical Stress [Phase ${burnoutStreak + 1}/3]`,
        desc: locale === 'id'
          ? `Kepala terasa mau pecah karena stres maksimal selama ${burnoutStreak + 1} babak berturut-turut. Jika dibiarkan sampai 3 babak, tubuhmu bakal tumbang dan terpaksa cuti kuliah. Segera ambil waktu istirahat atau kurangi beban stres!`
          : `Severe mental strain at max stress for ${burnoutStreak + 1} consecutive phases. Persisting for 3 phases causes immediate collapse and drop out!`,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (joy === 0) {
    items.push({
      key: 'hazard_apathy',
      name: locale === 'id' ? 'Hilang Semangat' : 'Zero Joy Hazard',
      turns: 0,
      meta: {
        title: locale === 'id'
          ? `Hilang Semangat [Babak ${apathyStreak + 1}/4]`
          : `Apathy Hazard [Phase ${apathyStreak + 1}/4]`,
        desc: locale === 'id'
          ? `Kamu merasa hampa dan kehilangan motivasi selama ${apathyStreak + 1} babak berturut-turut. Jika dibiarkan sampai 4 babak, kamu bakal menyerah dan putus kuliah. Luangkan waktu untuk bersantai atau lakukan hal yang kamu sukai!`
          : `Feeling empty and unmotivated for ${apathyStreak + 1} consecutive phases. Continuing for 4 phases results in dropping out from apathy!`,
        type: 'DEBUFF' as const,
        icon: AlertOctagon,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (mentalBurden >= 4) {
    items.push({
      key: 'mental_burden',
      name: locale === 'id' ? 'Beban Berat' : 'Heavy Mental Burden',
      turns: 0,
      meta: {
        title: locale === 'id' ? 'Beban Mental Berat' : 'Heavy Mental Burden',
        desc: locale === 'id'
          ? `Akumulasi tugas aktif (${mentalBurden}/6): Konsumsi energi meningkat jika beban mental melebihi 6.`
          : `Active tasks accumulation (${mentalBurden}/6): Energy consumption increases if mental burden exceeds 6.`,
        type: 'DEBUFF' as const,
        icon: Brain,
        colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
      },
    });
  }

  if (characterId === 'CHR-02') {
    if (run?.phase === 'Pagi') {
      items.push({
        key: 'nirmala_morning_sluggish',
        name: 'Lesu Pagi',
        turns: 0,
        meta: {
          title: 'Lesu Pagi (Nocturnal Muse)',
          desc: 'Pasif Karakter: Di babak Pagi, pilihan kartu berkurang 1 (hanya 2 kartu) dan pemulihan energi istirahat terpotong 50%.',
          type: 'DEBUFF' as const,
          icon: Clock,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
    items.push({
      key: 'night_surge',
      name: 'Night Surge',
      turns: 0,
      meta: {
        title: 'Night Surge (Nirmala)',
        desc: 'Pasif: Progres pengerjaan kartu & pemahaman meningkat 1.75x lipat saat babak Malam.',
        type: 'BUFF' as const,
        icon: Moon,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    });
  }

  // --- CHR-07 Bhumi ---
  if (characterId === 'CHR-07') {
    const bStacks = run?.burdenStacks ?? 0;
    const isOverwhelmed = Boolean(run?.isOverwhelmed);
    const left = run?.overwhelmedCyclesLeft ?? 0;
    if (isOverwhelmed) {
      items.push({
        key: 'bhumi_overwhelmed',
        name: 'Overwhelmed',
        turns: left,
        meta: {
          title: `Overwhelmed (${left} Hari Tersisa)`,
          desc: 'Sistem adaptif macet total. Kartu Adapt terkunci, Cadangan Energi hangus (0), Stres min 4, Energi max 4, Joy max 1, dan penalti -50% Pemahaman & Progres.',
          type: 'DEBUFF' as const,
          icon: Brain,
          colorClass: 'text-purple-900 border-purple-500 bg-purple-100',
        },
      });
    } else {
      const riskPct = (bStacks * 0.75).toFixed(1);
      items.push({
        key: 'bhumi_burden_stacks',
        name: 'Beban Adaptasi',
        turns: bStacks,
        meta: {
          title: `Beban Adaptasi (${bStacks} Stack)`,
          desc: `Setiap pemakaian kartu Adapt menambah 1–5 stack beban. Setiap stack memicu +0.75% risiko Overwhelmed di awal setiap babak (Risiko saat ini: ${riskPct}%).`,
          type: 'DEBUFF' as const,
          icon: Brain,
          colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
        },
      });
    }

    const reserve = run?.energyReserve ?? 0;
    if (reserve > 0) {
      items.push({
        key: 'bhumi_energy_reserve',
        name: 'Cadangan Energi',
        turns: reserve,
        meta: {
          title: `Cadangan Energi (${reserve}⚡)`,
          desc: 'Energi tersimpan hasil konversi adaptif. Akan otomatis digunakan untuk menutup kekurangan energi saat memainkan kartu teknik.',
          type: 'BUFF' as const,
          icon: Zap,
          colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
        },
      });
    }
  }

  // --- CHR-08 Mahika ---
  if (characterId === 'CHR-08') {
    const cStacks = run?.criticalStacks ?? 0;
    const isCodeBlue = Boolean(run?.isCodeBlue);

    if (isCodeBlue) {
      const cbPhases = run?.codeBluePhasesCount ?? 0;
      items.push({
        key: 'mahika_code_blue',
        name: `CODE BLUE (${cbPhases}/8)`,
        turns: cbPhases,
        meta: {
          title: `Darurat Medis: CODE BLUE (${cbPhases}/8 Babak Menuju Kolaps)`,
          desc: `Kondisi kegawatdaruratan klinis aktif! Energi dan Joy terkunci di 1, stres bertambah +1 tiap babak. Peluang menarik kartu Revival adalah 33%. Jika bertahan selama 8 babak (2 cycle) tanpa memainkan kartu Revival, Mahika akan mengalami kolaps mental (Drop Out karena Burnout).`,
          type: 'DEBUFF' as const,
          icon: AlertOctagon,
          colorClass: 'text-rose-900 border-rose-600 bg-rose-100',
        },
      });
    } else if (cStacks > 0) {
      items.push({
        key: 'mahika_critical_stacks',
        name: `Ambang Kritis (${cStacks}/3)`,
        turns: cStacks,
        meta: {
          title: `Ambang Kritis (${cStacks}/3 Akumulasi Stres Penuh)`,
          desc: `Stres telah mencapai titik maksimal (10) sebanyak ${cStacks} kali (kumulatif). Jika mencapai 3 kali, Mahika akan langsung memasuki fase darurat CODE BLUE! Pemulihan istirahat berkurang 33% per stack.`,
          type: 'DEBUFF' as const,
          icon: Flame,
          colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
        },
      });
    }

    if (!isCodeBlue && cStacks === 0) {
      items.push({
        key: 'mahika_istirahat_prima',
        name: 'Istirahat Prima',
        turns: 0,
        meta: {
          title: 'Istirahat Prima (+50% Pemulihan)',
          desc: 'Pemulihan klinis: Selama tidak berada di ambang kritis, aksi Istirahat Sejenak memulihkan 50% lebih banyak Energi dan mengikis stres lebih efektif.',
          type: 'BUFF' as const,
          icon: Sun,
          colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
        },
      });
    }

    items.push({
      key: 'mahika_triage_permanent',
      name: 'Triase Klinis',
      turns: 0,
      meta: {
        title: 'Triase Klinis (Naluri Meja Belajar)',
        desc: 'Naluri dokter gawat darurat: Mahika memetakan urgensi tiap tugas di mejanya dalam 3 tingkatan (Stabil +15%, Prioritas +30%, Gawat Darurat +45% Progres). Pantau penanda sticky note triase pada lembar tugas di meja!',
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-teal-900 border-teal-500 bg-teal-100',
      },
    });

    const completedCount = run?.activeTasks?.filter((t) => t.status === 'COMPLETED').length ?? 0;
    if (completedCount > 0) {
      const uBonus = completedCount * 3;
      const pBonus = completedCount * 4;
      items.push({
        key: 'mahika_veni_vidi_vici',
        name: 'Veni Vidi Vici',
        turns: completedCount,
        meta: {
          title: `Veni Vidi Vici (+${pBonus}% Progres, +${uBonus}% Paham)`,
          desc: `Dedikasi dokter muda: Setiap tugas yang berhasil dikumpulkan memberikan dorongan motivasi belajar permanen sebesar +${pBonus}% Progres dan +${uBonus}% Poin Pemahaman pada seluruh aksi berikutnya (Saat ini: ${completedCount} tugas selesai).`,
          type: 'BUFF' as const,
          icon: Sparkles,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
  }

  // --- CHR-09 Rendra ---
  if (characterId === 'CHR-09') {
    const dStacks = run?.devilStacks ?? 0;
    const isCourt = Boolean(run?.isTheCourt);
    const cdLeft = run?.carpeDiemCyclesLeft ?? 0;
    const jmLeft = run?.judgementCyclesLeft ?? 0;
    const totalU = Object.values(run?.courseUnderstanding ?? {}).reduce((sum, v) => sum + (v ?? 0), 0);
    const emperorSplash = Math.floor(totalU * 0.1);

    items.push({
      key: 'rendra_the_emperor',
      name: 'The Emperor',
      turns: emperorSplash,
      meta: {
        title: `The Emperor (+${emperorSplash} Progres Menyebar)`,
        desc: `Kharisma & Pemahaman Menyeluruh: Rendra menguasai gambaran besar materi kuliah. Setiap akumulasi pemahaman dari seluruh mata kuliah (saat ini total ${totalU} poin pemahaman) menghasilkan tambahan +${emperorSplash} progres belajar setiap kali Rendra belajar menggunakan cara apa pun. Progres tambahan ini otomatis mengalir dan menyebar merata ke tugas-tugas kuliah yang sedang aktif (baik yang di meja maupun di laci tugas). Jika malam hari terjadi Sidang Putusan (The Court), kelipatan vonis sidang juga ikut melipatgandakan bonus ini!`,
        type: 'BUFF' as const,
        icon: Crown,
        colorClass: 'text-amber-900 border-amber-600 bg-amber-50',
      },
    });

    if (isCourt) {
      const courtInfo = getCourtVariantInfo(run?.courtVariant);
      items.push({
        key: 'rendra_the_court',
        name: 'The Court',
        turns: 0,
        meta: {
          title: `Sidang Malam: ${courtInfo.label}`,
          desc: `Pengali Efek: ${courtInfo.multiplierText} · Peluang Berkah: ${courtInfo.blessingChancePercent}%\nKomposisi Meja: ${courtInfo.compositionText}\n💡 Petunjuk: ${courtInfo.tacticalHint}`,
          type: 'SPECIAL' as const,
          icon: Scale,
          colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
        },
      });
    } else {
      const courtChance = (dStacks * 1.5).toFixed(1);
      items.push({
        key: 'rendra_devil_stacks',
        name: 'Devil Stake',
        turns: dStacks,
        meta: {
          title: `Devil's Stake (${dStacks} Stack)`,
          desc: `Akumulasi taruhan malam: Setiap kartu teknik biasa yang dimainkan menambah +1 stack (+1,5% peluang The Court saat Malam). Peluang The Court saat ini: ${courtChance}%.`,
          type: 'SPECIAL' as const,
          icon: Scale,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }

    if (cdLeft > 0) {
      items.push({
        key: 'rendra_carpe_diem',
        name: 'Carpe Diem',
        turns: cdLeft,
        meta: {
          title: `Carpe Diem (${cdLeft} Hari)`,
          desc: 'Kemenangan spektakuler di Mahkamah Malam! Progres dan perolehan pemahaman berlipat ganda, dan energi melimpah.',
          type: 'BUFF' as const,
          icon: Zap,
          colorClass: 'text-emerald-900 border-emerald-500 bg-emerald-100',
        },
      });
    }

    if (jmLeft > 0) {
      items.push({
        key: 'rendra_judgement',
        name: 'Judgement',
        turns: jmLeft,
        meta: {
          title: `Judgement (${jmLeft} Hari)`,
          desc: 'Hukuman Mahkamah Malam akibat kalah taruhan: Energi terkunci dan penalti stres.',
          type: 'DEBUFF' as const,
          icon: AlertTriangle,
          colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
        },
      });
    }
  }

  // --- CHR-10 Rasheed ---
  if (characterId === 'CHR-10') {
    const isCrash = Boolean(run?.isAiCatastrophicCrash);
    const driftRiskPct = Math.round(run?.aiDriftRisk ?? 0);
    const hasAiTask = Boolean(run?.aiSlotTaskId);

    // Pasif Bawaan: Riset Kognitif AI Otonom (+8~20 Pemahaman tiap babak)
    items.push({
      key: 'rasheed_ai_pretraining',
      name: 'Riset AI Otonom',
      turns: hasAiTask ? 20 : 15,
      meta: {
        title: 'Riset Kognitif AI (Pasif Bawaan)',
        desc: hasAiTask
          ? 'Asisten AI aktif melakukan riset & pemodelan (+8~20 Pemahaman tiap babak pada mata kuliah tugas di Slot 2).'
          : 'Asisten AI melakukan crawling & riset mandiri (+5~15 Pemahaman tiap babak pada mata kuliah acak).',
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-indigo-900 border-indigo-400 bg-indigo-100',
      },
    });

    const extraBurden = (!isCrash && driftRiskPct >= 25) ? Math.floor(driftRiskPct / 25) : 0;
    items.push({
      key: 'rasheed_ai_copilot',
      name: 'AI Co-Pilot',
      turns: driftRiskPct,
      meta: {
        title: isCrash
          ? 'AI Co-Pilot (RUSAK / ERROR)'
          : hasAiTask
          ? `AI Co-Pilot Aktif (${driftRiskPct}% Drift${extraBurden > 0 ? ` · +${extraBurden} Beban` : ''})`
          : 'AI Co-Pilot (Standby)',
        desc: isCrash
          ? 'Sistem AI mengalami kerusakan logika! Buka terminal Sudoku 4x4 untuk mereparasi bobot model (memakan 2 babak belajar di lab).'
          : hasAiTask
          ? `Tugas di Slot 2 dikerjakan otomatis oleh AI (+8~15 Progres/babak). Peluang error: ${driftRiskPct}%. Setiap 25% drift menyumbang +1 Beban Mental (${extraBurden > 0 ? `saat ini +${extraBurden}` : 'belum ada'}).`
          : 'Slot 2 kosong. Pasang tugas berlabel [AI] ke Slot Co-Pilot agar dikerjakan otomatis tiap babak.',
        type: isCrash ? ('DEBUFF' as const) : ('BUFF' as const),
        icon: Bot,
        colorClass: isCrash
          ? 'text-rose-900 border-rose-500 bg-rose-100'
          : 'text-sky-900 border-sky-400 bg-sky-100',
      },
    });

    // 4 Bug Diagnostik AI (Noticeable Debuff di Status Bar)
    if (run?.activeAiIssues && run.activeAiIssues.length > 0) {
      for (const issue of run.activeAiIssues) {
        if (issue === 'HALLUCINATION') {
          items.push({
            key: 'ai_issue_hallucination',
            name: 'Halusinasi AI',
            turns: 1,
            meta: {
              title: 'Debuff AI: Halusinasi Bobot Model',
              desc: 'Bobot model AI terdistorsi: Output pengerjaan tugas di Slot 2 berisiko mengalami anomali (-2~4 Progres) dan menambah +1 sel kosong Sudoku saat debug.',
              type: 'DEBUFF' as const,
              icon: Brain,
              colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
            },
          });
        } else if (issue === 'API_ERROR') {
          items.push({
            key: 'ai_issue_api_error',
            name: 'API Error',
            turns: 1,
            meta: {
              title: 'Debuff AI: API Error Overload',
              desc: 'Gateway API cloud AI timeout / rate limit: AI Co-Pilot berhenti memproses tugas (0 progres) dan menambah +1 sel kosong Sudoku saat debug.',
              type: 'DEBUFF' as const,
              icon: AlertTriangle,
              colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
            },
          });
        } else if (issue === 'LOW_PERFORM') {
          items.push({
            key: 'ai_issue_low_perform',
            name: 'AI Throttling',
            turns: 1,
            meta: {
              title: 'Debuff AI: Thermal Throttling',
              desc: 'VRAM komputasi lab panas / throttling: Kecepatan pengerjaan tugas AI di Slot 2 dipotong 50% dan menambah +1 sel kosong Sudoku saat debug.',
              type: 'DEBUFF' as const,
              icon: Zap,
              colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
            },
          });
        } else if (issue === 'DISCONNECT') {
          items.push({
            key: 'ai_issue_disconnect',
            name: 'AI Disconnect',
            turns: 2,
            meta: {
              title: 'Debuff AI: Socket Disconnect',
              desc: 'Koneksi socket sub-agent ke server lab kampus putus: Pasif continuous pemahaman AI tidak masuk (0 pemahaman) dan menambah +2 sel kosong Sudoku saat debug.',
              type: 'DEBUFF' as const,
              icon: AlertOctagon,
              colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
            },
          });
        }
      }
    }
  }

  // --- CHR-11 Nindya ---
  if (characterId === 'CHR-11') {
    const isScaleLocked = Boolean(run?.scaleLockActive);
    const isStudio = Boolean(run?.isStudioCharrette);
    const isHangover = Boolean(run?.isStudioHangover);

    if (isScaleLocked) {
      items.push({
        key: 'nindya_scale_lock',
        name: 'Scale Lock',
        turns: 0,
        meta: {
          title: 'Scale Lock (Studio Dasar)',
          desc: 'Bimbingan ketat dosen: Kamu wajib menyelesaikan dan mengumpulkan seluruh 3 tugas Kecil studio sebelum diizinkan menyentuh tugas skala Sedang, Besar, atau Tugas Akhir.',
          type: 'DEBUFF' as const,
          icon: AlertTriangle,
          colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
        },
      });
    }

    const bonusPct = mentalBurden >= 6 ? 50 : mentalBurden >= 3 ? 25 : 0;
    items.push({
      key: 'nindya_daya_dukung',
      name: 'Daya Dukung',
      turns: bonusPct,
      meta: {
        title: `Daya Dukung Arsitektur (+${bonusPct}% Progres)`,
        desc: `Ketahanan mahasiswa arsitektur: Semakin tinggi beban mental dari tugas di meja, semakin cepat progres pengerjaan karya (Beban ${mentalBurden}/6 -> Bonus +${bonusPct}%).`,
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });

    if (isStudio) {
      items.push({
        key: 'nindya_studio_charrette',
        name: 'Studio Charrette',
        turns: 0,
        meta: {
          title: 'Studio Charrette (Fokus Immortal)',
          desc: 'Studio maket arsitektur berlangsung: Energi tidak berkurang (biaya 0), Joy terkunci di 1, dan Stres terkunci di 9. Hanya 5 kartu terpilih yang bisa dimainkan hari ini.',
          type: 'SPECIAL' as const,
          icon: Sparkles,
          colorClass: 'text-purple-900 border-purple-500 bg-purple-100',
        },
      });
    }

    if (isHangover) {
      items.push({
        key: 'nindya_studio_hangover',
        name: 'Studio Hangover',
        turns: 0,
        meta: {
          title: 'Studio Hangover (1 Siklus Penuh)',
          desc: 'Efek samping begadang maraton di studio: Energi maksimal dibatasi 5, Joy maksimal dibatasi 5, dan Stres minimal 5 sepanjang hari.',
          type: 'DEBUFF' as const,
          icon: Flame,
          colorClass: 'text-stone-800 border-stone-400 bg-stone-200',
        },
      });
    }
  }

  // --- CHR-12 Pia ---
  if (characterId === 'CHR-12' && run?.piaActiveReaction) {
    const reactionKey = run.piaActiveReaction;
    const def = Object.values(REACTION_DEFINITIONS).find((r) => r.key === reactionKey || r.name === reactionKey);
    const rName = def?.name ?? reactionKey;
    const pos = def?.positiveEffect ?? '+ Efek Katalis Aktif';
    const neg = def?.negativeEffect ?? '- Efek Samping Beban Aktif';
    const isExtinguished = (reactionKey === 'leChatelierEquilibrium' || reactionKey === 'leChatelierDynamicEquilibrium') && Boolean(run?.isLeChatelierExtinguished);

    items.push({
      key: 'pia_reaction_katalis',
      name: isExtinguished ? 'Katalis Padam' : 'Katalis Reagen',
      turns: 0,
      meta: {
        title: isExtinguished ? `Katalis Kimia: ${rName} [PADAM]` : `Katalis Kimia: ${rName} (Katalis)`,
        desc: isExtinguished
          ? `⚠️ Seluruh buff padam untuk sisa Chapter karena Stres menyentuh angka 8.`
          : `Efek Katalis Chapter ${run?.piaActiveChapter ?? 1}: ${pos}`,
        type: isExtinguished ? ('DEBUFF' as const) : ('BUFF' as const),
        icon: isExtinguished ? AlertTriangle : FlaskConical,
        colorClass: isExtinguished
          ? 'text-stone-700 border-stone-400 bg-stone-200 line-through opacity-80'
          : 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });

    items.push({
      key: 'pia_reaction_beban',
      name: 'Beban Toksik',
      turns: 0,
      meta: {
        title: `Beban Toksik: ${rName} (Toksisitas)`,
        desc: `Efek Samping Chapter ${run?.piaActiveChapter ?? 1}: ${neg}`,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
      },
    });
  }

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-2 relative select-none">
      {items.map((item) => {
        const Icon = item.meta.icon;

        return (
          <div
            key={item.key}
            onClick={() => {
              if (item.key.startsWith('ai_issue_')) {
                soundManager.playCue('warning');
                useGameStore.getState().openSudokuDebug();
              }
            }}
            onMouseEnter={() => setHoveredKey(item.key)}
            onMouseLeave={() => setHoveredKey(null)}
            className={`relative w-12 h-12 rounded-xl border flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${item.meta.colorClass}`}
          >
            <Icon size={22} />

            {item.turns > 0 && (
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-[var(--color-coffee-dark)] border border-[var(--color-paper-cream)] rounded-full text-xs font-black text-[var(--color-paper-cream)] leading-none">
                {item.turns}
              </span>
            )}

            {/* Flat Paper Popover Tooltip (Muncul ke Bawah Drop-down, 100% Solid & Bebas Terpotong) */}
            {hoveredKey === item.key && (
              <div className="absolute top-full mt-3 left-0 z-[100] w-[420px] pointer-events-none text-left select-none drop-shadow-xl">
                <div className="w-full bg-[#FAF6EE] border-2 border-[var(--color-coffee-roast)] rounded-xl p-4 space-y-2 shadow-xl relative">
                  {/* Panah Indikator ke Atas */}
                  <div className="absolute -top-1.5 left-4 w-3.5 h-3.5 bg-[#FAF6EE] border-t-2 border-l-2 border-[var(--color-coffee-roast)] rotate-45" />

                  <div className="flex items-center justify-between border-b border-[var(--color-coffee-roast)]/20 pb-1.5 relative z-10 gap-2">
                    <span className="font-black text-base text-[var(--color-ink)] truncate">
                      {item.meta.title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-black tracking-wider uppercase shrink-0 ${
                        item.meta.type === 'BUFF'
                          ? 'bg-emerald-100 border border-emerald-300 text-emerald-800'
                          : item.meta.type === 'SPECIAL'
                          ? 'bg-amber-100 border border-amber-300 text-amber-800'
                          : 'bg-rose-100 border border-rose-300 text-rose-800'
                      }`}
                    >
                      {item.meta.type === 'BUFF' ? 'POSITIF' : item.meta.type === 'SPECIAL' ? 'KHUSUS' : 'NEGATIF'}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-ink)] font-semibold leading-relaxed relative z-10 whitespace-pre-line">
                    {item.meta.desc}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
