// src/engine/i18n.test.ts - Vitest Unit Tests for Multi-Language Engine
import { describe, it, expect } from 'vitest';
import {
  t,
  tPhase,
  tScale,
  tTier,
  tRarity,
  tCourse,
  registerDataOverlay,
  interpolate,
} from './i18n';
import type { LocaleId } from '../data/locales/types';

describe('Pure i18n Engine', () => {
  it('interpolates template variables correctly', () => {
    expect(interpolate('Hello {{name}}!', { name: 'Raden' })).toBe('Hello Raden!');
    expect(interpolate('Day {{cycle}} - Score {{score}}', { cycle: 3, score: 95 })).toBe('Day 3 - Score 95');
    expect(interpolate('No params here')).toBe('No params here');
  });

  it('translates common UI keys across all 6 locales', () => {
    const locales: LocaleId[] = ['id', 'en', 'en-slang', 'zh', 'ja', 'es-MX'];
    for (const loc of locales) {
      const confirmText = t('common.confirm', undefined, loc);
      expect(confirmText).toBeTruthy();
      expect(confirmText).not.toBe('common.confirm');
    }

    expect(t('common.confirm', undefined, 'id')).toBe('Konfirmasi');
    expect(t('common.confirm', undefined, 'en')).toBe('Confirm');
    expect(t('common.confirm', undefined, 'en-slang')).toBe('Bet, Do It');
    expect(t('common.confirm', undefined, 'zh')).toBe('确认');
    expect(t('common.confirm', undefined, 'ja')).toBe('決定');
    expect(t('common.confirm', undefined, 'es-MX')).toBe('Sobres, Dale');
  });

  it('falls back properly when key is missing in target locale', () => {
    // en-slang missing key falls back to en or id
    expect(t('phases.Pagi', undefined, 'id')).toBe('Pagi');
    expect(t('phases.Pagi', undefined, 'en')).toBe('Morning');
    expect(t('phases.Pagi', undefined, 'en-slang')).toBe('Morning Grind');
    expect(t('phases.Pagi', undefined, 'zh')).toBe('清晨早八');
    expect(t('phases.Pagi', undefined, 'ja')).toBe('朝の一限');
    expect(t('phases.Pagi', undefined, 'es-MX')).toBe('Mañanita (Clase de 7)');
  });

  it('translates game phases, scales, tiers, and rarities', () => {
    expect(tPhase('Malam', 'en')).toBe('Night');
    expect(tScale('Tugas Akhir', 'en-slang')).toBe('Final Boss (Thesis)');
    expect(tTier('Paripurna', 'ja')).toBe('マスター');
    expect(tRarity('Sangat Rendah', 'zh')).toBe('极低概率');
  });

  it('translates courses via registered data overlays and keeps Indonesian as default', () => {
    expect(tCourse('Komunikasi Massa', 'id')).toBe('Komunikasi Massa');

    registerDataOverlay('en', {
      courses: {
        'Komunikasi Massa': 'Mass Communication',
      },
    });

    expect(tCourse('Komunikasi Massa', 'en')).toBe('Mass Communication');
    expect(tCourse('Metodologi Penelitian', 'en')).toBe('Metodologi Penelitian'); // unmapped fallback
  });
});
