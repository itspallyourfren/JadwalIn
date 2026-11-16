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
import { t, type LocaleId } from '../engine/i18n';
import type { ActiveRunState, ConditionState } from '../data/types';
import { EVENT_CONDITION_DISPLAY, getEventConditionDisplay } from '../engine/campusEvent';
import {
  getCourtVariantInfo,
  REACTION_DEFINITIONS,
  isDraftingFatigued,
  calcRasheedEasyAiProgress,
  calcNindyaEasyUncollectedBonus,
} from '../engine/expertMechanics';
import {
  CAMPUS_EVENT_PREFIX,
  CONDITION_TYPE_BADGE_LABELS,
  STATIC_CONDITION_LOCALES,
} from '../data/locales/conditionLocales';
import { getDynamicConditionText } from '../data/locales/dynamicConditionLocales';
import { isFallacyCard } from '../data/fallacyCards';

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
    desc: 'Fokus puncak & tenang (Joy >= 7, Stres <= 4): Setiap kartu belajar memberi bonus +5 Progres dan hemat 1 Energi selama 2 babak (3 babak untuk Sheva), hilang jika Joy < 7 atau Stres > 4.',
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
    desc: 'Rehat sore yang menenangkan (-3 Stres): Saat memasuki babak Malam, setiap aksi belajarmu otomatis menyumbang bonus +4 Progres ke 2 tugas aktif secara acak (jeda 1 hari).',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  buff_calm_noon: {
    title: 'Calm Noon',
    desc: 'Rehat sore yang menenangkan (-3 Stres): Saat memasuki babak Malam, setiap aksi belajarmu otomatis menyumbang bonus +4 Progres ke 2 tugas aktif secara acak (jeda 1 hari).',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  calm_noon_cooldown: {
    title: 'Calm Noon (Masa Jeda)',
    desc: 'Efek Calm Noon sedang beristirahat sementara dan bisa terpicu lagi setelah melewati jeda 1 hari penuh.',
    type: 'SPECIAL',
    icon: Clock,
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
  competition_fail_stress: {
    title: 'Tekanan Pasca-Lomba',
    desc: 'Target lomba tidak tercapai tepat waktu: Menimbulkan +1 Stres sementara selama 2 siklus (tanpa penalti IPK).',
    type: 'DEBUFF',
    icon: Flame,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  taskFreeze: {
    title: 'Task Freeze (Kewalahan Tugas)',
    desc: 'Pikiran buntu karena Joy habis (0) atau lebih dari 3 tugas mepet tenggat: Pemulihan Joy saat Istirahat Sejenak menjadi 75% (minimal +2) sampai Joy kembali ke angka 2.',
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
    desc: 'Kantuk berat sehabis makan kenyang: Progres pengerjaan tugas berkurang 10%.',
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
    desc: 'Daftar prioritas esok hari sudah disiapkan malam ini: Pada babak Pagi berikutnya, kartu belajar atau hadir kuliah hemat 1 Energi (-1⚡) dan mendapat bonus +6 Progres.',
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
  sleep_inertia: {
    title: 'Sleep Inertia (Kantuk Berat)',
    desc: 'Bangun tidur mendadak: Efisiensi fokus pengerjaan tugas berkurang 30% (Progres ×0.7) selama babak ini.',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  nsdr_alertness: {
    title: 'Kewaspadaan NSDR',
    desc: 'Fokus mendalam sehabis protokol istirahat NSDR: Perolehan Poin Pemahaman dan Progres meningkat +25% pada babak ini.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  exercise_snack_focus: {
    title: 'Fokus Olahraga Mikro',
    desc: 'Aliran darah dan oksigen segar ke otak: Seluruh kartu belajar hemat 1 Energi dan mendapat bonus +15% Progres.',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  tahu_celah: {
    title: 'Tahu Celah Kuliah',
    desc: 'Memahami celah penilaian dosen: Kartu belajar yang menambah progres mendapat bonus +20% Progres pada tugas aktif.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  meja_bersih: {
    title: 'Meja Belajar Bersih',
    desc: 'Meja belajar rapi dan bebas distraksi: Mengurangi beban pikiran (-1 Beban Mental) dan memberi bonus +2 Progres tiap kartu.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
  },
  jam_terbang: {
    title: 'Jam Terbang Mahasiswa',
    desc: 'Pengalaman matang menghadapi ritme semester: Efisiensi kartu belajar meningkat +15% Progres dan hemat 1 Energi.',
    type: 'BUFF',
    icon: Crown,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
};

export const resolveConditionMeta = (c: ConditionState, locale: LocaleId = 'id'): { meta: ConditionMeta; badgeCount: number } => {
  if (c.key === 'habit_stacking_count') {
    const count = Math.max(1, parseInt(c.name.match(/\d+/)?.[0] ?? '1', 10));
    const currentBonus = count >= 2 ? (count - 1) * 6 : 0;
    const nextBonus = count * 6;
    const loc = getDynamicConditionText('habit_stacking_count', locale, { count, currentBonus, nextBonus });
    return {
      badgeCount: count,
      meta: {
        title: loc?.title ?? `Habit Stacking (Rantai Kebiasaan x${count})`,
        desc: loc?.desc ?? `Kebiasaan kecil yang terus ditumpuk secara konsisten! Kartu Habit Stacking telah kamu pakai ${count} kali (+${currentBonus} Progres terakhir). Pemakaian berikutnya akan langsung memberi bonus +${nextBonus} Progres!`,
        type: 'BUFF',
        icon: Sparkles,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    };
  }

  if (c.key === 'seinfeld_streak') {
    const streak = Math.max(1, parseInt(c.name.match(/x(\d+)/)?.[1] ?? c.name.match(/\d+/)?.[0] ?? '1', 10));
    const nextStreak = streak + 1;
    const nextBonus = 8 + nextStreak * 2;
    const loc = getDynamicConditionText('seinfeld_streak', locale, { streak, nextStreak, nextBonus });
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : streak,
      meta: {
        title: loc?.title ?? `Rantai Konsistensi Seinfeld (x${streak})`,
        desc: loc?.desc ?? `Jangan putus rantai belajarmu! Kartu Seinfeld Strategy dijamin muncul lagi di tanganmu babak berikutnya. Jika dipakai beruntun (x${nextStreak}), kamu mendapat total +${nextBonus} Progres!`,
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
        ? '+16 Pemahaman & +1 Joy'
        : '+21 Pemahaman, +2 Joy, dan -1 Stres';
    const loc = getDynamicConditionText('leitner_box_count', locale, { box, nextBox });
    return {
      badgeCount: box,
      meta: {
        title: loc?.title ?? `Sistem Leitner (Kotak ${box}/3)`,
        desc: loc?.desc ?? `Kartu catatanmu sudah naik ke Kotak ${box} dari 3 tingkat penguasaan. Saat kamu memakai kartu Leitner System lagi, tingkatnya naik ke Kotak ${nextBox} (${nextBoxReward}).`,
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
    const loc = getDynamicConditionText('interleaving_switch_count', locale, { switches, nextBonusUnd, nextBonusProg });
    return {
      badgeCount: switches,
      meta: {
        title: loc?.title ?? `Rotasi Interleaving (Pergantian x${switches})`,
        desc: loc?.desc ?? `Kamu telah berganti mata kuliah sebanyak ${switches} kali saat Interleaving aktif! Pergantian matkul berikutnya akan memberi bonus bertingkat +${nextBonusUnd} Pemahaman dan +${nextBonusProg} Progres!`,
        type: 'BUFF',
        icon: Sparkles,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    };
  }

  if (EVENT_CONDITION_DISPLAY[c.key]) {
    const evt = getEventConditionDisplay(c.key, locale);
    const prefix = CAMPUS_EVENT_PREFIX[locale] ?? CAMPUS_EVENT_PREFIX.en;
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
      meta: {
        title: `${prefix}: ${evt.title}`,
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
    const base = CONDITION_META[c.key];
    const loc = locale !== 'id' ? STATIC_CONDITION_LOCALES[locale]?.[c.key] : undefined;
    return {
      badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
      meta: loc ? { ...base, title: loc.title, desc: loc.desc } : base,
    };
  }

  const parenMatch = c.name.match(/^([^(]+)\(([^)]+)\)/);
  const cleanTitle = parenMatch ? parenMatch[1].trim() : c.name;
  const detailHint = parenMatch ? parenMatch[2].trim() : '';
  const fallbackLoc = getDynamicConditionText('fallback_condition', locale, { title: cleanTitle, hint: detailHint });

  return {
    badgeCount: c.durationTurns > 0 ? c.durationTurns : 0,
    meta: {
      title: fallbackLoc?.title ?? cleanTitle,
      desc: fallbackLoc?.desc ?? (detailHint
        ? `Kondisi aktif pada karakter: ${detailHint}.`
        : `Kondisi "${cleanTitle}" sedang aktif memengaruhi aktivitas belajarmu.`),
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
  const dyn = (
    key: string,
    idTitle: string,
    idDesc: string,
    params: Record<string, string | number> = {}
  ) => getDynamicConditionText(key, locale, params) ?? { title: idTitle, desc: idDesc };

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
    const loc = dyn(
      'hazard_burnout',
      `Pikiran Tertekan [Babak ${burnoutStreak + 1}/3]`,
      `Kepala terasa mau pecah karena stres maksimal selama ${burnoutStreak + 1} babak berturut-turut. Jika dibiarkan sampai 3 babak, tubuhmu bakal tumbang dan terpaksa cuti kuliah. Segera ambil waktu istirahat atau kurangi beban stres!`,
      { step: burnoutStreak + 1 }
    );
    items.push({
      key: 'hazard_burnout',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (joy === 0) {
    const loc = dyn(
      'hazard_apathy',
      `Hilang Semangat [Babak ${apathyStreak + 1}/4]`,
      `Kamu merasa hampa dan kehilangan motivasi selama ${apathyStreak + 1} babak berturut-turut. Jika dibiarkan sampai 4 babak, kamu bakal menyerah dan putus kuliah. Luangkan waktu untuk bersantai atau lakukan hal yang kamu sukai!`,
      { step: apathyStreak + 1 }
    );
    items.push({
      key: 'hazard_apathy',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: AlertOctagon,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (mentalBurden >= 4) {
    const loc = dyn(
      'mental_burden',
      'Beban Mental Berat',
      `Akumulasi tugas aktif (${mentalBurden}/6): Setiap poin di atas 6 memangkas Progres -10% (maksimal -40%) dan menambah konsumsi Energi.`,
      { mentalBurden }
    );
    items.push({
      key: 'mental_burden',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: Brain,
        colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
      },
    });
  }

  if (stress >= 8 && stress < 10) {
    const loc = dyn(
      'hazard_high_stress',
      `Stres Tinggi [Ambang Bahaya ${stress}/10]`,
      `Stres berada di level ${stress}/10: Efisiensi perolehan progres belajar berkurang -25% dan sangat rentan memicu Burnout jika menyentuh angka 10. Ambil Istirahat Sejenak untuk meredakan stres!`,
      { stress }
    );
    items.push({
      key: 'hazard_high_stress',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: Flame,
        colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
      },
    });
  }

  const absCount = run?.absenceCount ?? 0;
  if (absCount >= 1) {
    const loc = dyn(
      'hazard_absence_warning',
      `Batas Presensi Kritis [${absCount}/1 Bolos]`,
      `Kamu telah membolos kuliah sebanyak ${absCount} kali (toleransi maksimal 1 kali). Jika membolos 1 kali lagi, kamu akan langsung Dikeluarkan dari Kampus (Drop Out)!`,
      { absenceCount: absCount }
    );
    items.push({
      key: 'hazard_absence_warning',
      name: loc.title,
      turns: absCount,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  const sdNights = run?.sleepDebtNights ?? 0;
  if (sdNights >= 1 && sdNights < 3) {
    const loc = dyn(
      'hazard_sleep_debt_buildup',
      `Begadang Beruntun [${sdNights}/3 Malam]`,
      `Kamu sudah begadang ${sdNights} malam berturut-turut. Jika mencapai 3 malam tanpa tidur cukup, kamu akan mengalami Sleep Debt dan otomatis melewatkan 1 babak Pagi!`,
      { nights: sdNights }
    );
    items.push({
      key: 'hazard_sleep_debt_buildup',
      name: loc.title,
      turns: sdNights,
      meta: {
        ...loc,
        type: 'DEBUFF' as const,
        icon: Moon,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    });
  }

  if (run?.isClutchSubmitted) {
    const loc = dyn(
      'clutch_submit_active',
      'Aturan 85% Aktif (Kumpul Nekat)',
      'Tugas Akhir telah dikumpulkan secara nekat di atas 85% progres! Kamu terbebas dari beban tugas akhir dan berhak melangkah menuju sidang kelulusan.'
    );
    items.push({
      key: 'clutch_submit_active',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Sparkles,
        colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
      },
    });
  }

  if (run?.endgamePhase?.isActive && run?.endgamePhase.choiceMode === 'CONTINUE') {
    const loc = dyn(
      'closing_phase_active',
      'Fase Penutupan Semester',
      'Seluruh siklus kuliah utama telah berakhir. Kamu berada di fase bebas untuk menyelesaikan sisa tugas atau menaikkan pemahaman sebelum sidang evaluasi IPK!'
    );
    items.push({
      key: 'closing_phase_active',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Clock,
        colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
      },
    });
  }

  const ipkBonus = run?.competitionIpkBonus ?? 0;
  if (ipkBonus > 0) {
    const loc = dyn(
      'competition_ipk_bonus',
      `Juara Lomba Akademik (+${ipkBonus.toFixed(2)} IPK)`,
      `Prestasi membanggakan di kompetisi kampus! Memberikan suntikan bonus permanen sebesar +${ipkBonus.toFixed(2)} ke IPK akhir semestermu.`,
      { bonus: ipkBonus.toFixed(2) }
    );
    items.push({
      key: 'competition_ipk_bonus',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'BUFF' as const,
        icon: Crown,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    });
  }

  const fallacyCount = run?.hand?.filter((id) => isFallacyCard(id)).length ?? 0;
  if (fallacyCount > 0) {
    const fLoc = dyn(
      'hand_fallacy_aura',
      `Aura Kesesatan Pikir (${fallacyCount} Kartu di Tangan)`,
      'Pikiran terdistorsi kesesatan logika! Kartu Kesesatan Logika di tangan memicu penalti pasif pada seluruh kartu belajar yang kamu mainkan. Mainkan kartu ini atau lakukan Reroll untuk membersihkan tanganmu!',
      { count: fallacyCount }
    );
    items.push({
      key: 'hand_fallacy_aura',
      name: fLoc.title,
      turns: fallacyCount,
      meta: {
        ...fLoc,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (run?.pendingHandMods) {
    const phm = run.pendingHandMods;
    if ((phm.handSizeBonus ?? 0) > 0) {
      const loc = dyn(
        'pending_hand_size_bonus',
        `Pilihan Ide Belajar (+${phm.handSizeBonus} Kartu)`,
        `Inspirasi belajar terbuka lebar: Di babak berikutnya, pilihan kartu di tanganmu bertambah +${phm.handSizeBonus} kartu ekstra.`,
        { bonus: phm.handSizeBonus ?? 1 }
      );
      items.push({
        key: 'pending_hand_size_bonus',
        name: loc.title,
        turns: phm.expiresInPhases ?? 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sparkles,
          colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
        },
      });
    }

    if ((phm.freeRerolls ?? 0) > 0) {
      const loc = dyn(
        'pending_free_rerolls',
        `Peluang Cari Ide Gratis (${phm.freeRerolls} Reroll)`,
        `Kamu memiliki ${phm.freeRerolls} kesempatan Cari Ide Lain (Reroll) gratis tanpa mengurangi kuota reroll harianmu!`,
        { count: phm.freeRerolls ?? 1 }
      );
      items.push({
        key: 'pending_free_rerolls',
        name: loc.title,
        turns: phm.freeRerolls ?? 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sparkles,
          colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
        },
      });
    }

    if (phm.reservedCategory && phm.reservedCategory.length > 0) {
      const catText = phm.reservedCategory.join(', ');
      const loc = dyn(
        'pending_reserved_category',
        `Fokus Kategori Khusus (${catText})`,
        `Tangan kartu pada babak berikutnya dijamin memuat kartu dengan kategori [${catText}].`,
        { category: catText }
      );
      items.push({
        key: 'pending_reserved_category',
        name: loc.title,
        turns: phm.expiresInPhases ?? 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sparkles,
          colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
        },
      });
    }

    if (phm.reservedStudyCard) {
      const loc = dyn(
        'pending_reserved_study_card',
        'Jaminan Kartu Belajar Inti',
        'Pikiran terfokus pada materi kuliah: Tangan kartu pada babak berikutnya dijamin memuat minimal 1 kartu teknik belajar inti!'
      );
      items.push({
        key: 'pending_reserved_study_card',
        name: loc.title,
        turns: phm.expiresInPhases ?? 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Brain,
          colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
        },
      });
    }

    if ((phm.focusCap ?? 0) > 0) {
      const loc = dyn(
        'pending_focus_cap',
        `Kapasitas Fokus Terbatas (${phm.focusCap} Babak)`,
        `Fokus belajar dibatasi maksimal ${phm.focusCap} babak sebelum perlu mengambil waktu istirahat penyegaran.`,
        { cap: phm.focusCap ?? 1 }
      );
      items.push({
        key: 'pending_focus_cap',
        name: loc.title,
        turns: phm.expiresInPhases ?? 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Clock,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
  }

  if (run?.pendingEffects && run.pendingEffects.length > 0) {
    if (run.pendingEffects.some((e) => e.type === 'sleepConsolidation')) {
      const loc = dyn(
        'pending_sleep_consolidation',
        'Konsolidasi Memori Tidur',
        'Proses konsolidasi ingatan sedang berlangsung saat tidur malam. Pemahaman materi akan otomatis dicairkan saat bangun di babak Pagi esok hari!'
      );
      items.push({
        key: 'pending_sleep_consolidation',
        name: loc.title,
        turns: 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Moon,
          colorClass: 'text-indigo-900 border-indigo-400 bg-indigo-100',
        },
      });
    }
    if (run.pendingEffects.some((e) => e.type === 'ifThenCheck')) {
      const loc = dyn(
        'pending_if_then_plan',
        'Rencana Implementasi If-Then',
        'Komitmen tindakan belajar telah dirancang. Jika kamu memenuhi komitmen tindakan sesuai rencana, kamu akan mendapat bonus progres dan pemulihan semangat!'
      );
      items.push({
        key: 'pending_if_then_plan',
        name: loc.title,
        turns: 1,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sparkles,
          colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
        },
      });
    }
  }

  const defCount = run?.deferredReturnCards?.length ?? 0;
  if (defCount > 0) {
    const loc = dyn(
      'deferred_return_cards',
      `Kartu Tertunda (${defCount} Kartu)`,
      `Ada ${defCount} kartu teknik yang sedang ditangguhkan dan akan otomatis kembali ke tangan atau tumpukan kartu pada siklus/babak berikutnya.`,
      { count: defCount }
    );
    items.push({
      key: 'deferred_return_cards',
      name: loc.title,
      turns: defCount,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Clock,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    });
  }

  const ltmCount = run?.longTermMemoryPile?.length ?? 0;
  if (ltmCount > 0) {
    const loc = dyn(
      'long_term_memory_pile',
      `Memori Jangka Panjang (${ltmCount} Kartu)`,
      `Sebanyak ${ltmCount} kartu konsep penting telah tersimpan di memori jangka panjang dan siap dipanggil kembali saat dibutuhkan tanpa membebani tumpukan kartu aktif.`,
      { count: ltmCount }
    );
    items.push({
      key: 'long_term_memory_pile',
      name: loc.title,
      turns: ltmCount,
      meta: {
        ...loc,
        type: 'BUFF' as const,
        icon: Brain,
        colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
      },
    });
  }

  const failStreak = run?.riskFailStreak ?? 0;
  if (failStreak >= 2) {
    const loc = dyn(
      'taruhan_safety_net',
      `Jaring Pengaman Taruhan (Gagal ${failStreak}x)`,
      `Kamu telah mengalami kegagalan taruhan risiko tinggi sebanyak ${failStreak} kali berturut-turut. Jaring pengaman aktif: Efek kartu berisiko berikutnya dijamin berhasil atau meminimalkan kerugian!`,
      { streak: failStreak }
    );
    items.push({
      key: 'taruhan_safety_net',
      name: loc.title,
      turns: failStreak,
      meta: {
        ...loc,
        type: 'BUFF' as const,
        icon: Scale,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });
  }

  // --- CHR-01 Raden ---
  if (characterId === 'CHR-01') {
    if (run?.phase === 'Malam') {
      const loc = dyn(
        'raden_night_fatigue',
        'Kelelahan Malam (Raden)',
        'Pasif Karakter: Di babak Malam, konsentrasi Raden menurun sehingga kartu belajar membutuhkan ekstra 1 Energi.'
      );
      items.push({
        key: 'raden_night_fatigue',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Moon,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
    const locSoc = dyn(
      'raden_social_rest',
      'Rehat Sosial (Raden)',
      'Pasif Karakter: Setiap kali mengambil Istirahat Sejenak, Raden memulihkan +1 Joy tambahan dari interaksi sosial.'
    );
    items.push({
      key: 'raden_social_rest',
      name: locSoc.title,
      turns: 0,
      meta: {
        ...locSoc,
        type: 'BUFF' as const,
        icon: Sun,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });
  }

  if (characterId === 'CHR-02') {
    if (run?.phase === 'Pagi') {
      const loc = dyn(
        'nirmala_morning_sluggish',
        'Lesu Pagi (Nocturnal Muse)',
        'Pasif Karakter: Di babak Pagi, pilihan kartu berkurang 1 (hanya 2 kartu) dan pemulihan energi istirahat terpotong 50%.'
      );
      items.push({
        key: 'nirmala_morning_sluggish',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Clock,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
    const surgeLoc = dyn(
      'night_surge',
      'Night Surge (Nirmala)',
      'Pasif: Progres pengerjaan kartu & pemahaman meningkat 1.5x lipat (+50%) saat babak Malam.'
    );
    items.push({
      key: 'night_surge',
      name: surgeLoc.title,
      turns: 0,
      meta: {
        ...surgeLoc,
        type: 'BUFF' as const,
        icon: Moon,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    });
  }

  // --- CHR-03 Celyn ---
  if (characterId === 'CHR-03') {
    const loc = dyn(
      'celyn_perfectionist',
      'Perfeksionis Ambisius (Celyn)',
      'Pasif Karakter: Dapat memoles tugas hingga 120%, kartu ≥10 Progres memberi +10% Pemahaman, Tugas Akhir ≥100% memberi +0.05 IPK; kartu >10 Progres memicu +1 Stres dan dilarang memakai Aturan 85%.'
    );
    items.push({
      key: 'celyn_perfectionist',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Crown,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    });
  }

  // --- CHR-04 Fabian ---
  if (characterId === 'CHR-04') {
    if (run?.phase === 'Pagi') {
      const loc = dyn(
        'fabian_morning_hustle',
        'Semangat Pagi (Fabian)',
        'Pasif Karakter: Di babak Pagi, Fabian memulai hari dengan 4 pilihan kartu di tangan (+1 kartu ekstra).'
      );
      items.push({
        key: 'fabian_morning_hustle',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sun,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }
    const threatLoc = dyn(
      'fabian_no_rest_threat',
      'Tekanan Workaholic (Fabian)',
      'Pasif Karakter: Jika melewati 1 hari penuh (4 babak) tanpa mengambil istirahat sama sekali, Fabian terkena kelelahan -3 Energi keesokan paginya.'
    );
    items.push({
      key: 'fabian_no_rest_threat',
      name: threatLoc.title,
      turns: 0,
      meta: {
        ...threatLoc,
        type: 'DEBUFF' as const,
        icon: Flame,
        colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
      },
    });
    const sideLoc = dyn(
      'fabian_side_hustle',
      'Side Hustle (Fabian)',
      'Pasif Karakter: Kartu eksklusif Side Hustle (1x per Chapter) mengurangi -1 Beban Mental selama 3 babak dan memicu bonus acak.'
    );
    items.push({
      key: 'fabian_side_hustle',
      name: sideLoc.title,
      turns: 0,
      meta: {
        ...sideLoc,
        type: 'BUFF' as const,
        icon: Zap,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });
  }

  // --- CHR-05 Divan ---
  if (characterId === 'CHR-05') {
    const loc = dyn(
      'divan_reflective_learner',
      'Pembelajar Reflektif (Divan)',
      'Pasif Karakter: Setiap istirahat memberi +2 Energi ekstra & +150% Pemahaman pada rehat edukatif, namun kartu praktis (0 Pemahaman) berkurang -20% Progres.'
    );
    items.push({
      key: 'divan_reflective_learner',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'BUFF' as const,
        icon: Brain,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
      },
    });
  }

  // --- CHR-06 Sheva ---
  if (characterId === 'CHR-06') {
    const loc = dyn(
      'sheva_deep_architect',
      'Arsitek Sistem (Sheva)',
      'Pasif Karakter: Pemahaman struktur kode dan logika sistematis membuat kartu berlabel Teknik Analitis memberi bonus +25% Progres.'
    );
    items.push({
      key: 'sheva_deep_architect',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-indigo-900 border-indigo-400 bg-indigo-100',
      },
    });
  }

  // --- CHR-07 Bhumi ---
  if (characterId === 'CHR-07') {
    if (run?.adaptUsedThisCycle) {
      const loc = dyn(
        'bhumi_adapt_cooldown',
        'Cooldown Adaptasi (1x per Hari)',
        'Kartu teknik Adapt telah digunakan pada hari ini. Kamu baru bisa menggunakan kartu Adapt kembali pada siklus berikutnya.'
      );
      items.push({
        key: 'bhumi_adapt_cooldown',
        name: loc.title,
        turns: 1,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Clock,
          colorClass: 'text-stone-800 border-stone-400 bg-stone-200',
        },
      });
    }
    const bStacks = run?.burdenStacks ?? 0;
    const isOverwhelmed = Boolean(run?.isOverwhelmed);
    const left = run?.overwhelmedCyclesLeft ?? 0;
    if (isOverwhelmed) {
      const loc = dyn(
        'bhumi_overwhelmed',
        `Overwhelmed (${left} Hari Tersisa)`,
        'Sistem adaptif macet total. Kartu Adapt terkunci, Cadangan Energi hangus (0), Stres min 4, Energi max 4, Joy max 1, dan penalti -50% Pemahaman & Progres.',
        { left }
      );
      items.push({
        key: 'bhumi_overwhelmed',
        name: loc.title,
        turns: left,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Brain,
          colorClass: 'text-purple-900 border-purple-500 bg-purple-100',
        },
      });
    } else {
      const riskPct = (bStacks * 0.75).toFixed(1);
      const loc = dyn(
        'bhumi_burden_stacks',
        `Beban Adaptasi (${bStacks} Stack)`,
        `Setiap pemakaian kartu Adapt menambah 1–5 stack beban. Setiap stack memicu +0.75% risiko Overwhelmed di awal setiap babak (Risiko saat ini: ${riskPct}%).`,
        { bStacks, riskPct }
      );
      items.push({
        key: 'bhumi_burden_stacks',
        name: loc.title,
        turns: bStacks,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Brain,
          colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
        },
      });
    }

    const reserve = run?.energyReserve ?? 0;
    if (reserve > 0) {
      const loc = dyn(
        'bhumi_energy_reserve',
        `Cadangan Energi (${reserve}⚡)`,
        'Energi tersimpan hasil konversi adaptif. Akan otomatis digunakan untuk menutup kekurangan energi saat memainkan kartu teknik.',
        { reserve }
      );
      items.push({
        key: 'bhumi_energy_reserve',
        name: loc.title,
        turns: reserve,
        meta: {
          ...loc,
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
      const loc = dyn(
        'mahika_code_blue',
        `Darurat Medis: CODE BLUE (${cbPhases}/8 Babak Menuju Kolaps)`,
        `Kondisi kegawatdaruratan klinis aktif! Energi dan Joy terkunci di 1, stres bertambah +1 tiap babak. Peluang menarik kartu Revival adalah 33%. Jika bertahan selama 8 babak (2 cycle) tanpa memainkan kartu Revival, Mahika akan mengalami kolaps mental (Drop Out karena Burnout).`,
        { cbPhases }
      );
      items.push({
        key: 'mahika_code_blue',
        name: loc.title,
        turns: cbPhases,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: AlertOctagon,
          colorClass: 'text-rose-900 border-rose-600 bg-rose-100',
        },
      });
    } else if (cStacks > 0) {
      const loc = dyn(
        'mahika_critical_stacks',
        `Ambang Kritis (${cStacks}/3 Akumulasi Stres Penuh)`,
        `Stres telah mencapai titik maksimal (10) sebanyak ${cStacks} kali (kumulatif). Jika mencapai 3 kali, Mahika akan langsung memasuki fase darurat CODE BLUE! Pemulihan istirahat berkurang 33% per stack.`,
        { cStacks }
      );
      items.push({
        key: 'mahika_critical_stacks',
        name: loc.title,
        turns: cStacks,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Flame,
          colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
        },
      });
    }

    if (!isCodeBlue && cStacks === 0) {
      const loc = dyn(
        'mahika_istirahat_prima',
        'Istirahat Prima (+50% Pemulihan)',
        'Pemulihan klinis: Selama tidak berada di ambang kritis, aksi Istirahat Sejenak memulihkan 50% lebih banyak Energi dan mengikis stres lebih efektif.'
      );
      items.push({
        key: 'mahika_istirahat_prima',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Sun,
          colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
        },
      });
    }

    const triageLoc = dyn(
      'mahika_triage_permanent',
      'Triase Klinis (Naluri Meja Belajar)',
      'Naluri dokter gawat darurat: Mahika memetakan urgensi tiap tugas di mejanya dalam 3 tingkatan (Stabil +15%, Prioritas +30%, Gawat Darurat +45% Progres). Pantau penanda sticky note triase pada lembar tugas di meja!'
    );
    items.push({
      key: 'mahika_triage_permanent',
      name: triageLoc.title,
      turns: 0,
      meta: {
        ...triageLoc,
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-teal-900 border-teal-500 bg-teal-100',
      },
    });

    const completedCount = run?.activeTasks?.filter((t) => t.status === 'COMPLETED').length ?? 0;
    if (completedCount > 0) {
      const uBonus = completedCount * 3;
      const pBonus = completedCount * 4;
      const loc = dyn(
        'mahika_veni_vidi_vici',
        `Veni Vidi Vici (+${pBonus}% Progres, +${uBonus}% Paham)`,
        `Dedikasi dokter muda: Setiap tugas yang berhasil dikumpulkan memberikan dorongan motivasi belajar permanen sebesar +${pBonus}% Progres dan +${uBonus}% Poin Pemahaman pada seluruh aksi berikutnya (Saat ini: ${completedCount} tugas selesai).`,
        { pBonus, uBonus, completedCount }
      );
      items.push({
        key: 'mahika_veni_vidi_vici',
        name: loc.title,
        turns: completedCount,
        meta: {
          ...loc,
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

    const empLoc = dyn(
      'rendra_the_emperor',
      `The Emperor (+${emperorSplash} Progres Menyebar)`,
      `Kharisma & Pemahaman Menyeluruh: Rendra menguasai gambaran besar materi kuliah. Setiap akumulasi pemahaman dari seluruh mata kuliah (saat ini total ${totalU} poin pemahaman) menghasilkan tambahan +${emperorSplash} progres belajar setiap kali Rendra belajar menggunakan cara apa pun. Progres tambahan ini otomatis mengalir dan menyebar merata ke tugas-tugas kuliah yang sedang aktif (baik yang di meja maupun di laci tugas). Jika malam hari terjadi Sidang Putusan (The Court), kelipatan vonis sidang juga ikut melipatgandakan bonus ini!`,
      { emperorSplash, totalU }
    );
    items.push({
      key: 'rendra_the_emperor',
      name: empLoc.title,
      turns: emperorSplash,
      meta: {
        ...empLoc,
        type: 'BUFF' as const,
        icon: Crown,
        colorClass: 'text-amber-900 border-amber-600 bg-amber-50',
      },
    });

    if (isCourt) {
      const courtInfo = getCourtVariantInfo(run?.courtVariant);
      const loc = dyn(
        'rendra_the_court',
        `Sidang Malam: ${courtInfo.label}`,
        `Pengali Efek: ${courtInfo.multiplierText} · Peluang Berkah: ${courtInfo.blessingChancePercent}%\nKomposisi Meja: ${courtInfo.compositionText}\n💡 Petunjuk: ${courtInfo.tacticalHint}`,
        {
          courtLabel: courtInfo.label,
          mult: courtInfo.multiplierText,
          blessingPct: courtInfo.blessingChancePercent,
          comp: courtInfo.compositionText,
          hint: courtInfo.tacticalHint,
        }
      );
      items.push({
        key: 'rendra_the_court',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'SPECIAL' as const,
          icon: Scale,
          colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
        },
      });
    } else {
      const courtChance = (dStacks * 1.5).toFixed(1);
      const loc = dyn(
        'rendra_devil_stacks',
        `Devil's Stake (${dStacks} Stack)`,
        `Akumulasi taruhan malam: Setiap kartu teknik biasa yang dimainkan menambah +1 stack (+1,5% peluang The Court saat Malam). Peluang The Court saat ini: ${courtChance}%.`,
        { dStacks, courtChance }
      );
      items.push({
        key: 'rendra_devil_stacks',
        name: loc.title,
        turns: dStacks,
        meta: {
          ...loc,
          type: 'SPECIAL' as const,
          icon: Scale,
          colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
        },
      });
    }

    if (cdLeft > 0) {
      const loc = dyn(
        'rendra_carpe_diem',
        `Carpe Diem (${cdLeft} Hari)`,
        'Kemenangan spektakuler di Mahkamah Malam! Progres dan perolehan pemahaman berlipat ganda, dan energi melimpah.',
        { cdLeft }
      );
      items.push({
        key: 'rendra_carpe_diem',
        name: loc.title,
        turns: cdLeft,
        meta: {
          ...loc,
          type: 'BUFF' as const,
          icon: Zap,
          colorClass: 'text-emerald-900 border-emerald-500 bg-emerald-100',
        },
      });
    }

    if (jmLeft > 0) {
      const loc = dyn(
        'rendra_judgement',
        `Judgement (${jmLeft} Hari)`,
        'Hukuman Mahkamah Malam akibat kalah taruhan: Energi terkunci dan penalti stres.',
        { jmLeft }
      );
      items.push({
        key: 'rendra_judgement',
        name: loc.title,
        turns: jmLeft,
        meta: {
          ...loc,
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

    const preLoc = dyn(
      'rasheed_ai_pretraining',
      'Riset Kognitif AI (Pasif Bawaan)',
      hasAiTask
        ? 'Asisten AI aktif melakukan riset & pemodelan (+8~20 Pemahaman tiap babak pada mata kuliah tugas di Slot 2).'
        : 'Asisten AI melakukan crawling & riset mandiri (+5~15 Pemahaman tiap babak pada mata kuliah acak).',
      { hasAiTask: hasAiTask ? 1 : 0 }
    );
    items.push({
      key: 'rasheed_ai_pretraining',
      name: preLoc.title,
      turns: hasAiTask ? 20 : 15,
      meta: {
        ...preLoc,
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-indigo-900 border-indigo-400 bg-indigo-100',
      },
    });

    const extraBurden = (!isCrash && driftRiskPct >= 25) ? Math.floor(driftRiskPct / 25) : 0;
    const copilotLoc = dyn(
      'rasheed_ai_copilot',
      isCrash
        ? 'AI Co-Pilot (RUSAK / ERROR)'
        : hasAiTask
        ? `AI Co-Pilot Aktif (${driftRiskPct}% Drift${extraBurden > 0 ? ` · +${extraBurden} Beban` : ''})`
        : 'AI Co-Pilot (Standby)',
      isCrash
        ? 'Sistem AI mengalami kerusakan logika! Buka terminal Sudoku 4x4 untuk mereparasi bobot model (memakan 2 babak belajar di lab).'
        : hasAiTask
        ? `Tugas di Slot 2 dikerjakan otomatis oleh AI (+8~15 Progres/babak). Peluang error: ${driftRiskPct}%. Setiap 25% drift menyumbang +1 Beban Mental (${extraBurden > 0 ? `saat ini +${extraBurden}` : 'belum ada'}).`
        : 'Slot 2 kosong. Pasang tugas berlabel [AI] ke Slot Co-Pilot agar dikerjakan otomatis tiap babak.',
      { isCrash: isCrash ? 1 : 0, hasAiTask: hasAiTask ? 1 : 0, driftRiskPct, extraBurden }
    );
    items.push({
      key: 'rasheed_ai_copilot',
      name: copilotLoc.title,
      turns: driftRiskPct,
      meta: {
        ...copilotLoc,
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
          const loc = dyn(
            'ai_issue_hallucination',
            'Debuff AI: Halusinasi Bobot Model',
            'Bobot model AI terdistorsi: Output pengerjaan tugas di Slot 2 berisiko mengalami anomali (-2~4 Progres) dan menambah +1 sel kosong Sudoku saat debug.'
          );
          items.push({
            key: 'ai_issue_hallucination',
            name: loc.title,
            turns: 1,
            meta: {
              ...loc,
              type: 'DEBUFF' as const,
              icon: Brain,
              colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
            },
          });
        } else if (issue === 'API_ERROR') {
          const loc = dyn(
            'ai_issue_api_error',
            'Debuff AI: API Error Overload',
            'Gateway API cloud AI timeout / rate limit: AI Co-Pilot berhenti memproses tugas (0 progres) dan menambah +1 sel kosong Sudoku saat debug.'
          );
          items.push({
            key: 'ai_issue_api_error',
            name: loc.title,
            turns: 1,
            meta: {
              ...loc,
              type: 'DEBUFF' as const,
              icon: AlertTriangle,
              colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
            },
          });
        } else if (issue === 'LOW_PERFORM') {
          const loc = dyn(
            'ai_issue_low_perform',
            'Debuff AI: Thermal Throttling',
            'VRAM komputasi lab panas / throttling: Kecepatan pengerjaan tugas AI di Slot 2 dipotong 50% dan menambah +1 sel kosong Sudoku saat debug.'
          );
          items.push({
            key: 'ai_issue_low_perform',
            name: loc.title,
            turns: 1,
            meta: {
              ...loc,
              type: 'DEBUFF' as const,
              icon: Zap,
              colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
            },
          });
        } else if (issue === 'DISCONNECT') {
          const loc = dyn(
            'ai_issue_disconnect',
            'Debuff AI: Socket Disconnect',
            'Koneksi socket sub-agent ke server lab kampus putus: Pasif continuous pemahaman AI tidak masuk (0 pemahaman) dan menambah +2 sel kosong Sudoku saat debug.'
          );
          items.push({
            key: 'ai_issue_disconnect',
            name: loc.title,
            turns: 2,
            meta: {
              ...loc,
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
    if (isDraftingFatigued(stress, mentalBurden)) {
      const loc = dyn(
        'nindya_drafting_fatigue',
        'Kelelahan Menggambar Maket',
        'Tangan lelah sehabis maraton studio: Kartu teknik studio berikutnya memerlukan tambahan 1 Energi.'
      );
      items.push({
        key: 'nindya_drafting_fatigue',
        name: loc.title,
        turns: 1,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: Flame,
          colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
        },
      });
    }

    const isScaleLocked = Boolean(run?.scaleLockActive);
    const isStudio = Boolean(run?.isStudioCharrette);
    const isHangover = Boolean(run?.isStudioHangover);

    if (isScaleLocked) {
      const loc = dyn(
        'nindya_scale_lock',
        'Scale Lock (Studio Dasar)',
        'Bimbingan ketat dosen: Kamu wajib menyelesaikan dan mengumpulkan seluruh 3 tugas Kecil studio sebelum diizinkan menyentuh tugas skala Sedang, Besar, atau Tugas Akhir.'
      );
      items.push({
        key: 'nindya_scale_lock',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'DEBUFF' as const,
          icon: AlertTriangle,
          colorClass: 'text-amber-900 border-amber-500 bg-amber-100',
        },
      });
    }

    const bonusPct = mentalBurden >= 6 ? 50 : mentalBurden >= 3 ? 25 : 0;
    const gritLoc = dyn(
      'nindya_daya_dukung',
      `Daya Dukung Arsitektur (+${bonusPct}% Progres)`,
      `Ketahanan mahasiswa arsitektur: Semakin tinggi beban mental dari tugas di meja, semakin cepat progres pengerjaan karya (Beban ${mentalBurden}/6 -> Bonus +${bonusPct}%).`,
      { bonusPct, mentalBurden }
    );
    items.push({
      key: 'nindya_daya_dukung',
      name: gritLoc.title,
      turns: bonusPct,
      meta: {
        ...gritLoc,
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });

    if (isStudio) {
      const loc = dyn(
        'nindya_studio_charrette',
        'Studio Charrette (Fokus Immortal)',
        'Studio maket arsitektur berlangsung: Energi tidak berkurang (biaya 0), Joy terkunci di 1, dan Stres terkunci di 9. Hanya 5 kartu terpilih yang bisa dimainkan hari ini.'
      );
      items.push({
        key: 'nindya_studio_charrette',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
          type: 'SPECIAL' as const,
          icon: Sparkles,
          colorClass: 'text-purple-900 border-purple-500 bg-purple-100',
        },
      });
    }

    if (isHangover) {
      const loc = dyn(
        'nindya_studio_hangover',
        'Studio Hangover (1 Siklus Penuh)',
        'Efek samping begadang maraton di studio: Energi maksimal dibatasi 5, Joy maksimal dibatasi 5, dan Stres minimal 5 sepanjang hari.'
      );
      items.push({
        key: 'nindya_studio_hangover',
        name: loc.title,
        turns: 0,
        meta: {
          ...loc,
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
    const ch = run?.piaActiveChapter ?? 1;

    const katLoc = dyn(
      'pia_reaction_katalis',
      isExtinguished ? `Katalis Kimia: ${rName} [PADAM]` : `Katalis Kimia: ${rName} (Katalis)`,
      isExtinguished
        ? '⚠️ Seluruh buff padam sementara selama Stres >= 8, dan pulih otomatis jika Stres turun di bawah 8.'
        : `Efek Katalis Chapter ${ch}: ${pos}`,
      { rName, chapter: ch, pos, isExtinguished: isExtinguished ? 1 : 0 }
    );
    items.push({
      key: 'pia_reaction_katalis',
      name: katLoc.title,
      turns: 0,
      meta: {
        ...katLoc,
        type: isExtinguished ? ('DEBUFF' as const) : ('BUFF' as const),
        icon: isExtinguished ? AlertTriangle : FlaskConical,
        colorClass: isExtinguished
          ? 'text-stone-700 border-stone-400 bg-stone-200 line-through opacity-80'
          : 'text-emerald-900 border-emerald-400 bg-emerald-100',
      },
    });

    const toxLoc = dyn(
      'pia_reaction_beban',
      `Beban Toksik: ${rName} (Toksisitas)`,
      `Efek Samping Chapter ${ch}: ${neg}`,
      { rName, chapter: ch, neg }
    );
    items.push({
      key: 'pia_reaction_beban',
      name: toxLoc.title,
      turns: 0,
      meta: {
        ...toxLoc,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
      },
    });
  }

  // --- CHR-22 Bhumi (Mindfulness) ---
  if (characterId === 'CHR-22') {
    const loc = dyn(
      'bhumi_mindfulness',
      'Mindfulness (Peredam Stres)',
      'Kenaikan Stres > +3 ditahan di +3 dan kelebihannya otomatis menjadi Energi & Joy. Tugas Besar/TA -20% progres dasar, tugas baru +1 Stres, dan Joy positif -1.',
      {}
    );
    items.push({
      key: 'bhumi_mindfulness',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Brain,
        colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
      },
    });
  }

  // --- CHR-23 Rasheed (Friendly Companion) ---
  if (characterId === 'CHR-23' && run) {
    const pinnedIds = run.pinnedTaskIds ?? [];
    const target =
      (run.selectedTaskId ? run.activeTasks.find((t) => t.id === run.selectedTaskId && t.status === 'ACTIVE') : undefined) ??
      pinnedIds.map((pid) => run.activeTasks.find((t) => t.id === pid && t.status === 'ACTIVE')).find(Boolean);
    const und = target ? (run.courseUnderstanding[target.course] ?? 0) : 0;
    const aiProg = calcRasheedEasyAiProgress(und);
    const loc = dyn(
      'rasheed_friendly_companion',
      `Friendly Companion (+${aiProg} Progres/Babak)`,
      `Asisten AI membantu mencicil +${aiProg} Progres otomatis setiap pergantian babak (berdasarkan Pemahaman matkul). Perolehan Pemahaman -30% & Beban Mental +1 per tugas.`,
      { aiProg }
    );
    items.push({
      key: 'rasheed_friendly_companion',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: 'SPECIAL' as const,
        icon: Bot,
        colorClass: 'text-cyan-900 border-cyan-400 bg-cyan-100',
      },
    });
  }

  // --- CHR-24 Nindya (Resilient Builder) ---
  if (characterId === 'CHR-24' && run) {
    const uncollected = calcNindyaEasyUncollectedBonus(run.activeTasks ?? []);
    const pinnedCount = (run.pinnedTaskIds ?? []).filter((id) =>
      run.activeTasks?.some((t) => t.id === id && t.status === 'ACTIVE')
    ).length;
    const isLowDesk = pinnedCount < 2;
    const loc = dyn(
      'nindya_resilient_builder',
      `Resilient Builder (+${uncollected} Progres)`,
      `Bonus +${uncollected} Progres dari tugas belum dikumpul & +1 Energi saat tugas tuntas. Meja < 2 tugas: biaya kartu +2⚡ (${isLowDesk ? 'AKTIF SEKARANG' : 'Aman'}). Asistensi otomatis di 50%/75% (TA: 25%/50%/75%/90%).`,
      { uncollected, isLowDesk: isLowDesk ? 1 : 0 }
    );
    items.push({
      key: 'nindya_resilient_builder',
      name: loc.title,
      turns: 0,
      meta: {
        ...loc,
        type: isLowDesk ? ('DEBUFF' as const) : ('SPECIAL' as const),
        icon: Zap,
        colorClass: isLowDesk
          ? 'text-rose-900 border-rose-400 bg-rose-100'
          : 'text-blue-900 border-blue-400 bg-blue-100',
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
                      {CONDITION_TYPE_BADGE_LABELS[locale][item.meta.type]}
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
