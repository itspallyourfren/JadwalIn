// src/data/locales/wartaTypes.ts — Typed 3-Page Schema for Warta (Developer Update Notes)

export type BulletinTabId = 'latest' | 'cards' | 'app';

export type LatestChangeCategory = 'FEATURE' | 'L10N' | 'FIX' | 'UX';

export type CardNoteType = 'NEW' | 'BUFF' | 'ADJUST' | 'REWORK';

export interface WartaTabMeta {
  id: BulletinTabId;
  pageLabel: string;
  label: string;
  sub: string;
  footerTip: string;
}

export interface WartaShellMeta {
  buttonLabel: string;
  mastheadBadge: string;
  mastheadLine: string;
  title: string;
  activeVersionPill: string;
  prevPageTitle: string;
  nextPageTitle: string;
  closeTitle: string;
  footerBadge: string;
  closeButton: string;
}

export interface WartaLatestHighlight {
  categoryKey: LatestChangeCategory;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  title: string;
  desc: string;
}

export interface WartaLatestChangeItem {
  title: string;
  categoryKey: LatestChangeCategory;
  categoryLabel: string;
  desc: string;
}

export interface WartaLatestPage {
  badge: string;
  subtitle: string;
  headline: string;
  summary: string;
  pillarHeader: string;
  highlights: WartaLatestHighlight[];
  changesHeader: string;
  filterAllLabel: string;
  changes: WartaLatestChangeItem[];
}

export interface WartaCardPatchNote {
  name: string;
  type: CardNoteType;
  param: string;
  before?: string;
  after: string;
  reason: string;
}

export interface WartaCardsPage {
  filterPrefix: string;
  filterLabels: Record<'ALL' | CardNoteType, string>;
  typeBadges: Record<CardNoteType, string>;
  searchPlaceholder: string;
  emptyTemplate: string;
  paramPrefix: string;
  notes: WartaCardPatchNote[];
}

export interface WartaAppFeature {
  title: string;
  badge: string;
  desc: string;
}

export interface WartaAppPage {
  leftBadge: string;
  leftTag: string;
  leftHeadline: string;
  leftSummary: string;
  features: WartaAppFeature[];
  rightBadge: string;
  rightHeadline: string;
  rightSubheadline: string;
  rightQuote: string;
  rightTipLabel: string;
  rightTipText: string;
  rightCta: string;
  rightUrlLabel: string;
}

export interface WartaLocaleContent {
  shell: WartaShellMeta;
  tabs: WartaTabMeta[];
  latest: WartaLatestPage;
  cards: WartaCardsPage;
  app: WartaAppPage;
}
