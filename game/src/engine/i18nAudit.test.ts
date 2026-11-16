// src/engine/i18nAudit.test.ts - Regression tests for i18n coverage across conditions, campus events, floating badges, and action logs
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  t,
  tPhase,
  type LocaleId,
  formatActionLogTitle,
  formatActionLogDescription,
  formatActionLogEffect,
  localizeFloatingBadgeText,
  localizeRest,
} from './i18n';
import { getCampusEventFeedback } from './campusEvent';
import {
  CONDITION_TYPE_BADGE_LABELS,
  STATIC_CONDITION_LOCALES,
} from '../data/locales/conditionLocales';
import { getDynamicConditionText } from '../data/locales/dynamicConditionLocales';
import { getSpecialReference } from '../data/characterBriefingData';
import istirahatJson from '../data/istirahat.json';
import teknikJson from '../data/teknik.json';
import type { ActionLogEntry, CampusEventChoice, RestData } from '../data/types';

const ALL_LOCALES: LocaleId[] = ['id', 'en', 'en-slang', 'zh', 'ja', 'es-MX'];
const NON_ID_LOCALES: Exclude<LocaleId, 'id'>[] = ['en', 'en-slang', 'zh', 'ja', 'es-MX'];

describe('i18n Audit: CampusEvent, Docket, ConditionTray, FloatingBadges, ActionLog', () => {
  it('resolves all new UI keys across all 6 locales without raw key fallback', () => {
    const keys = [
      'common.phase',
      'topBar.conditionsTitle',
      'topBar.cardLocksTitle',
      'topBar.cardLockPermanent',
      'topBar.cardLockTagChapter',
      'topBar.cardLockTagDeferred',
      'topBar.cardLockTagPermanent',
      'campusEvent.badge',
      'campusEvent.chooseA',
      'campusEvent.chooseB',
      'docket.readyTargetLabel',
      'docket.readySubmitBtn',
      'docket.clutchSubmitTooltip',
      'docket.clutchTargetLabel',
      'docket.clutchSubmitBtn',
      'turnInModal.clutchTitle',
      'turnInModal.clutchBody',
      'turnInModal.confirmClutch',
      'researchConsent.badge',
      'researchConsent.step1Title',
      'researchConsent.btnDecline',
      'researchConsent.btnAgree',
      'researchConsent.actSmp',
      'researchConsent.actSma',
      'researchConsent.actMahasiswa',
      'researchConsent.actBekerja',
      'researchConsent.actNonAktif',
      'researchConsent.sigClear',
      'researchConsent.settingsBtnStop',
      'settingsModal.tabPrivacy',
      'settingsModal.tabCredits',
      'privacyLegal.privacyTitle',
      'privacyLegal.medicalDisclaimerTitle',
      'credits.devTitle',
      'credits.audioTitle',
      'optionalTask.badge',
      'optionalTask.acceptBtn',
      'optionalTask.noDeadline',
      'endgameChoice.title',
      'endgameChoice.earlyTitle',
      'endgameChoice.continueTitle',
      'endgameChoice.closingBanner',
    ] as const;

    for (const loc of ALL_LOCALES) {
      for (const k of keys) {
        const val = t(k, undefined, loc);
        expect(val).not.toBe(k);
        expect(val.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('localizes getCampusEventFeedback stat badges and interludeText in Japanese', () => {
    const choice: CampusEventChoice = {
      label: '教授に報告して自分の担当に専念！',
      text: '教授に報告して自分の担当に専念！',
      progress: 15,
      understanding: 3,
      energy: -2,
      joy: 0,
      stress: 2,
      specialStatus: '"Integritas Kelompok": Efek hemat energi selama 8 Babak',
    };
    const fb = getCampusEventFeedback(choice, { cycle: 2, activeConditions: [] }, 'ja');
    expect(fb.items.some((i) => i.text.includes('+15 課題の進捗'))).toBe(true);
    expect(fb.items.some((i) => i.text.includes('+3 講義の理解度'))).toBe(true);
    expect(fb.items.some((i) => i.text.includes('-2 体力'))).toBe(true);
    expect(fb.interludeText).not.toContain('Dilema Kampus');
    expect(fb.interludeText).toContain('キャンパス・ジレンマ');
  });

  it('localizes Indonesian floating badge texts in all non-id locales', () => {
    const samples = [
      '+15 Progres',
      '+3 Pemahaman',
      '-2 Energi',
      '⚠️ Kesesatan Logika Masuk: Ad Hominem',
      '⚠️ Pemahaman Nol (Straw Man)',
      '⚠️ Progres -50% (Survivorship Bias)',
      '⚠️ +2 Stres (Ad Hominem)',
      '⚠️ +2 Biaya Energi (Appeal to Authority)',
      '⚠️ -2 Joy (False Dilemma)',
      '✨ Konsolidasi Tidur: +5 Pemahaman (Komunikasi Massa)',
      '🎯 Komitmen Ditepati: +12 Progres',
      '⚠️ Aturan 85%: Tugas Akhir Dikumpulkan!',
      '🔬 Riset Selesai (Fallback): Komunikasi Massa',
      '🌙 Konsolidasi Tidur Terjadwal',
      '😵 Pusing Tidur Siang (Progres ×0.7)',
      '⚡ Kewaspadaan NSDR (Pemahaman ×1.2)',
      '🏃 Fokus Olahraga (+1 Kartu & +10% Progres)',
      '🌳 Udara Segar (+1 Cari Ide Lain)',
      '👥 Sinergi Peer Teaching (+18 Pemahaman)',
      '💡 Tahu Celah (+25% Pemahaman Berikutnya)',
      '🗣️ Kebanyakan Ngobrol (Kurang Fokus)',
      '👥 Diskusi Kelompok Produktif!',
      '⚠️ Rapat Mendadak Dosen (Konsultasi Singkat)',
      '🎓 Bimbingan Dosen: Jaminan Kartu Kognitif',
      '🔍 Error Log: Fokus 1 Kartu (Efek ×1.5)',
      '💯 Uji Mandiri Berhasil!',
      '📝 Evaluasi Soal Keliru',
      '⚠️ Kalibrasi Meleset',
      '✨ Meja Bersih Bebas Distraksi',
      '📑 Catatan Cornell: Jaminan Kartu Belajar',
      '⚡ Atasi Kertas Kosong (+21 Progres)',
      '⚡ Menulis Cepat (+14 Progres)',
      '🕊️ Self-Compassion: Stres Mereda',
      '👑 Spaced Echo Tuntas: +5 Penguasaan Materi',
      '🔄 Spaced Echo (Tahap 1): Kembali Besok',
      '🎯 Zona Pas Belajar (+18 Pemahaman)',
      '📖 Materi Terlalu Mudah',
      '⚠️ Materi Terlalu Sulit (+2 Stres)',
      '💡 Konsep Sulit Ditembus (+10 Pemahaman)',
      '💡 Ide Cemerlang Muncul! (+25 Progres)',
      '🚶 Jalan Sore Santai (+4 Progres)',
      '🧠 Menyelidiki Fakta (+10 Pemahaman)',
      '🔄 Membedakan Konsep Antar-Matkul',
      '⚠️ Menguji Batas Materi (+14 Pemahaman, +3 Stres)',
      '🔥 Sinergi Konsultasi Dosen: Jam Terbang Aktif!',
      '💪 Latihan Terarah di Batas Kemampuan',
      '☕ Me Time: Relaksasi & +1 Cari Ide Lain',
      '✂️ Task Chunking: Tugas Dipecah 3 Sub-Tugas',
      '⚡ Kumpul Nekat: Tugas Langsung Selesai!',
      '📦 Kartu Kembali di Awal Chapter',
      '⏰ Melewati 1 Babak Berikutnya',
      '📋 Diskon Ivy Lee: Hemat 1 Energi & +6 Progres',
      '💼 Side Hustle: -1 Joy (Molor)',
      '🔄 Interleaving: Bonus Rotasi Matkul',
      '🔥 The Zone: +5 Progres & Hemat Energi',
      '📐 Deep Architect: +30% Progres The Zone',
      '🌙 Sinergi Malam Nirmala (1.5x Progres & Paham)',
      '☀️ Kelesuan Siang (-10% Pemahaman)',
      '🌙 Kelelahan Malam (+1 Biaya Energi)',
      '🎨 Karya Celyn (+10% Pemahaman)',
      '💎 Perfeksionis Celyn (+1 Stres)',
      '📝 Keraguan Skripsi Celyn (-5% Progres)',
      '📖 Reflective Learner (-20% Progres)',
      '💼 Side Hustle: +3 Energi',
      '💼 Side Hustle: +3 Joy',
      '💼 Side Hustle: -3 Stres',
      '💼 Side Hustle: +6 Pemahaman',
      '💼 Side Hustle: +10 Progres',
      '🧠 Beban Mental > 6 (-20% Progres)',
      '📐 Tertahan di 70% (Perlu ACC Dosen)',
      '🎉 Tugas Rampung (100%)',
      '✨ + Kondisi: Flow State',
      '✨ Calm Noon (+4 Progres Malam)',
      '😴 Tidur Nyenyak (Pemulihan 1.5x)',
      '📖 Membaca Novel (+10% Pemahaman)',
      '📱 Doomscrolling (-20% Pemahaman)',
      '☕ Nongkrong Kemaleman (Biaya Energi 2x)',
      '📺 Binge Watch (+1 Biaya Energi)',
      '🍔 Food Coma (-10% Progres)',
      '💤 Tidur Pulas (Lewati 1 Babak)',
      '⚠️ Penalti Begadang: Joy & Energi Terbatas',
      '✨ Tidur Cukup: Energi Pulih Maksimal',
      '⚠️ Drop Adrenaline Rush: Energi Drop ke 1 & Stres Naik',
      '⚠️ Sleep Debt: Lewatkan Babak Pagi',
      '💼 Hustle Nonstop: Penalti -3 Energi Pagi',
      '🎉 Tugas Selesai: Tinjauan Pustaka',
      '⚠️ Tugas Ditolak (Belum Rampung)',
      '🌊 Splash Progres: +10 (Tugas Akhir)',
      '🧪 Fischer: +15% Splash Meja (+1 Stres)',
      '🧪 Grignard: +1 Cari Ide & +20 Pemahaman',
      '✨ Revival: Code Blue Pulih!',
      '🔧 Sudoku Selesai: AI Tervalidasi!',
      '⏳ Menghabiskan 2 Babak',
      '📐 ACC Dosen Disetujui! Kunci 70% Terbuka',
      '📐 Coret Merah Dosen (-15% Progres)',
      '🧪 Sintesis: Esterifikasi Fischer',
      '✨ Kartu Baru: Pomodoro Technique',
      '🗑️ Rapikan Catatan: Belajar Bersama Dibuang',
      '✨ Kesesatan Logika Dihapus: Ad Hominem',
      '🎓 Beasiswa Terdaftar: -1 Stres Harian',
      '⏳ Tenggat +4 Babak',
      '🎲 Adaptasi Sukses! (+8 Paham, +6 Progres, -2 Energi)',
    ];
    for (const loc of NON_ID_LOCALES) {
      for (const s of samples) {
        const out = localizeFloatingBadgeText(s, loc);
        if (loc === 'en' && (s === '⚠️ -2 Joy (False Dilemma)' || s === '💼 Side Hustle: +3 Joy')) {
          expect(out).toBe(s);
        } else {
          expect(out).not.toBe(s);
        }
      }
    }
  });

  it('localizes all 7 ActionLogEntry types and common specialEffects in Japanese', () => {
    const entries: ActionLogEntry[] = [
      { id: '1', cycle: 1, phase: 'Pagi', type: 'CARD', title: 'Mainkan: Pomodoro Technique', description: 'Target: Review Jurnal | +10 Progres, +5 Pemahaman' },
      { id: '2', cycle: 1, phase: 'Siang', type: 'REST', title: 'Istirahat: Power Nap', description: 'Tidur singkat 20 menit untuk memulihkan energi.' },
      { id: '3', cycle: 1, phase: 'Sore', type: 'LECTURE', title: 'Hadir Kuliah: Komunikasi Massa', description: 'Hadir perkuliahan Komunikasi Massa (+20 Paham, -3⚡, +1⚠)', deltaUnderstanding: [{ course: 'Komunikasi Massa', delta: 20 }] },
      { id: '4', cycle: 1, phase: 'Sore', type: 'EVENT', title: 'Event: Menghilangnya Free Rider', description: 'Pilihan: "Kerjakan Sendiri"' },
      { id: '5', cycle: 1, phase: 'Pagi', type: 'TASK', title: 'Tugas Masuk: Review Jurnal', description: 'Menerima tugas kuliah resmi dari dosen pengampu: Komunikasi Massa (Skala: Kecil)' },
      { id: '6', cycle: 1, phase: 'Malam', type: 'TURN_IN', title: 'Kumpulkan: Review Jurnal', description: 'Mengumpulkan tugas' },
      { id: '7', cycle: 1, phase: 'Malam', type: 'NIGHT', title: 'Transisi Hari: Hari 1 → Hari 2', description: 'Tidur cukup, energi pulih penuh. Menuju Hari 2!' },
    ];

    for (const entry of entries) {
      expect(formatActionLogTitle(entry, 'ja')).not.toBe(entry.title);
      expect(formatActionLogDescription(entry, 'ja')).not.toBe(entry.description);
    }

    const effects = [
      '+ Kondisi: Integritas Kelompok (8 babak)',
      'Kesesatan Logika menyusup ke Catatan: Ad Hominem',
      'Tidur Cukup: Energi pulih penuh & Stres reda',
      'Beban Mental Terkendali (2/6): Tidak ada penalti malam',
      '⚠️ Appeal to Authority: Biaya Energi kartu membengkak +2⚡',
      'Task Freeze: Pemulihan Joy dari istirahat menjadi 75% (min +2)',
      'Calm Noon: Istirahat di babak Sore meredam -3 Stres dan memulihkan +2 Joy! Bonus +4 Progres aktif di babak Malam.',
      'Beasiswa Terdaftar: Stres berkurang -1 di pergantian hari',
      '⏳ Perpanjangan Tenggat: Tugas +4 Babak',
      '📚 Penguasaan Matkul >= 50%: +3 Pemahaman & +1 Joy',
      '🎲 Adaptasi Sukses! (+8 Paham, +6 Progres, -2 Energi)',
      'Guilt Trip: Memikirkan tugas aktif menambah +1 Stres ekstra',
      'Time Blocking: Efisiensi pemulihan istirahat berkurang 25% (75% normal)',
      'Doomscrolling: Efektivitas pemahaman belajar berkurang -20% selama 2 babak',
      'Hydroxide Flocculation: Pemulihan istirahat 2x lipat dan -3 Stres ekstra',
    ];
    for (const loc of NON_ID_LOCALES) {
      for (const eff of effects) {
        expect(formatActionLogEffect(eff, loc)).not.toBe(eff);
      }
    }
  });

  it('provides ConditionTray static, dynamic, and badge translations for all non-id locales', () => {
    for (const loc of ALL_LOCALES) {
      expect(CONDITION_TYPE_BADGE_LABELS[loc].BUFF).toBeTruthy();
      expect(CONDITION_TYPE_BADGE_LABELS[loc].SPECIAL).toBeTruthy();
      expect(CONDITION_TYPE_BADGE_LABELS[loc].DEBUFF).toBeTruthy();
    }
    const enKeys = Object.keys(STATIC_CONDITION_LOCALES.en);
    for (const loc of NON_ID_LOCALES) {
      for (const k of enKeys) {
        expect(STATIC_CONDITION_LOCALES[loc][k]?.title).toBeTruthy();
        expect(STATIC_CONDITION_LOCALES[loc][k]?.desc).toBeTruthy();
      }
      expect(getDynamicConditionText('seinfeld_streak', loc, { streak: 1, nextStreak: 2, nextBonus: 12 })?.title).toBeTruthy();
      expect(getDynamicConditionText('pia_reaction_katalis', loc, { rName: 'Le Chatelier', chapter: 1, pos: '+2', isExtinguished: 0 })?.title).toBeTruthy();
    }
  });

  it('keeps V2.5 balance copy aligned across all 6 locales and 1-sentence physical card descriptions', () => {
    for (const loc of NON_ID_LOCALES) {
      expect(localizeFloatingBadgeText('🧠 Beban Mental > 6 (-20% Progres)', loc)).not.toBe('🧠 Beban Mental > 6 (-20% Progres)');

      const nightSurge = getDynamicConditionText('night_surge', loc, {});
      expect(nightSurge?.desc).toContain('1.5');
      expect(nightSurge?.desc).not.toContain('1.75');

      const ivy = STATIC_CONDITION_LOCALES[loc].buff_ivy_lee;
      expect(ivy?.desc).not.toContain('50%');
      expect(ivy?.desc).not.toContain('+10');
      expect(ivy?.desc).toContain('+6');
    }

    const rests = istirahatJson as RestData[];
    const ist01 = rests.find((r) => r.id === 'IST_01')!;
    const ist02 = rests.find((r) => r.id === 'IST_02')!;
    const ist05 = rests.find((r) => r.id === 'IST_05')!;
    const ist11 = rests.find((r) => r.id === 'IST_11')!;
    for (const loc of NON_ID_LOCALES) {
      expect(localizeRest(ist01, loc).specialEffect).toContain('+3');
      expect(localizeRest(ist01, loc).specialEffect).not.toContain('+4');
      expect(localizeRest(ist02, loc).specialEffect).toContain('+1');
      expect(localizeRest(ist05, loc).specialEffect).toContain('40%');
      expect(localizeRest(ist11, loc).specialEffect).toContain('10%');
      expect(localizeRest(ist11, loc).specialEffect).not.toContain('15%');
    }

    for (const loc of ALL_LOCALES) {
      expect(t('conditions.theZoneDesc', undefined, loc)).toContain('7');
      expect(t('conditions.theZoneDesc', undefined, loc)).not.toContain('>= 9');
      expect(t('conditions.calmNoonDesc', undefined, loc)).toContain('4');
      expect(t('conditions.calmNoonDesc', undefined, loc)).not.toContain('+6');
      expect(t('conditions.taskFreezeDesc', undefined, loc)).toContain('75%');

      const piaRef = getSpecialReference('CHR-12', loc);
      expect(piaRef).toBeDefined();
      const joined = piaRef!.items.map((i) => `${i.positiveEffect} ${i.negativeEffect}`).join(' ');
      expect(joined).toContain('50%');
      expect(joined).not.toContain('+60%');
      expect(joined).toContain('15%');
      expect(joined).toContain('+7');
      expect(joined).not.toContain('+12');
    }

    for (const tek of teknikJson as Array<{ id: string; description: string }>) {
      const sentences = tek.description.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
      expect(sentences.length, `${tek.id} description exceeds 1 sentence: "${tek.description}"`).toBeLessThanOrEqual(1);
    }
  });

  it('resolves multi-phase event timings and every static t() call across all 6 locales', () => {
    expect(tPhase('Sore, Malam', 'id')).toBe('Sore, Malam');
    expect(tPhase('Pagi, Malam', 'en')).toBe('Morning, Night');
    expect(tPhase('Bebas', 'en')).toBe('Anytime');

    const srcDir = path.resolve(__dirname, '..');
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((ent) => {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) return walk(p);
        return /\.(ts|tsx)$/.test(ent.name) && !/\.test\./.test(ent.name) ? [p] : [];
      });

    const staticKeys = new Set<string>();
    const re = /\bt\(\s*['"]([a-zA-Z0-9_.-]+)['"]/g;
    for (const f of walk(srcDir)) {
      const txt = fs.readFileSync(f, 'utf8');
      let m: RegExpExecArray | null;
      while ((m = re.exec(txt)) !== null) staticKeys.add(m[1]);
    }

    const missing: string[] = [];
    for (const loc of ALL_LOCALES) {
      for (const key of staticKeys) {
        if (t(key, undefined, loc) === key) missing.push(`${loc}:${key}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
