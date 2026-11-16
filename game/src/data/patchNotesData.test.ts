import { describe, expect, it } from 'vitest';
import type { LocaleId } from './locales/types';
import { getWartaContent } from './patchNotesData';

const ALL_LOCALES: LocaleId[] = ['id', 'en', 'en-slang', 'zh', 'ja', 'es-MX'];
const INTERNAL_CODE_REGEX = /\b(TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|ACH_\d+|TSK-\d+)\b/;

describe('Warta (Developer Update Notes) 3-Page Multi-Language Completeness', () => {
  it('provides complete, non-empty 3-page update notes for all 6 locales', () => {
    for (const locale of ALL_LOCALES) {
      const content = getWartaContent(locale);

      expect(content.shell.title.trim().length).toBeGreaterThan(0);
      expect(content.shell.closeButton.trim().length).toBeGreaterThan(0);
      expect(content.shell.activeVersionPill.trim().length).toBeGreaterThan(0);

      expect(content.tabs.map((t) => t.id)).toEqual(['latest', 'cards', 'app']);
      for (const tab of content.tabs) {
        expect(tab.label.trim().length).toBeGreaterThan(0);
        expect(tab.footerTip.trim().length).toBeGreaterThan(0);
      }

      expect(content.latest.highlights).toHaveLength(4);
      expect(content.latest.changes.length).toBeGreaterThanOrEqual(8);

      expect(content.cards.notes.length).toBeGreaterThanOrEqual(16);
      expect(content.cards.notes.filter((n) => n.type === 'BUFF').length).toBeGreaterThanOrEqual(6);
      expect(content.cards.notes.filter((n) => n.type === 'ADJUST').length).toBeGreaterThanOrEqual(6);
      expect(content.cards.notes.filter((n) => n.type === 'REWORK').length).toBeGreaterThanOrEqual(3);
      for (const note of content.cards.notes) {
        expect(note.param.trim().length).toBeGreaterThan(0);
        expect(note.after.trim().length).toBeGreaterThan(0);
        expect(note.reason.trim().length).toBeGreaterThan(0);
      }

      expect(content.app.features).toHaveLength(3);
      expect(content.app.rightCta.trim().length).toBeGreaterThan(0);
    }
  });

  it('never leaks internal system codes (TEK_nn, FAL_nn, CHR-nn, END_nn, ACH_nn) into player-facing text', () => {
    for (const locale of ALL_LOCALES) {
      const serialized = JSON.stringify(getWartaContent(locale));
      expect(serialized).not.toMatch(INTERNAL_CODE_REGEX);
    }
  });

  it('localizes shell, tabs, and all 3 pages cleanly without Indonesian leakage in non-id locales', () => {
    const idContent = getWartaContent('id');
    for (const locale of ALL_LOCALES.filter((l) => l !== 'id')) {
      const content = getWartaContent(locale);
      expect(content.shell.closeButton).not.toBe(idContent.shell.closeButton);
      expect(content.shell.footerBadge).not.toBe(idContent.shell.footerBadge);
      expect(content.latest.headline).not.toBe(idContent.latest.headline);
      expect(content.latest.changes[0].desc).not.toBe(idContent.latest.changes[0].desc);
      expect(content.cards.notes[0].reason).not.toBe(idContent.cards.notes[0].reason);
      expect(content.cards.notes[3].reason).not.toBe(idContent.cards.notes[3].reason);
      expect(content.cards.searchPlaceholder).not.toBe(idContent.cards.searchPlaceholder);
      expect(content.app.leftHeadline).not.toBe(idContent.app.leftHeadline);
      expect(content.app.rightCta).not.toBe(idContent.app.rightCta);
    }
  });
});
