// src/data/locales/wartaTypes.ts — Typed Template & Schema for Warta (Developer Update Notes)

export type BulletinTabId = 'v22' | 'v21' | 'release' | 'cards' | 'app';

export type V21CardGroup = 'RECOVERY' | 'COGNITIVE' | 'EXEC_SOCIAL' | 'FALLACY';

export type AchievementTierKey = 'bronze' | 'silver' | 'gold' | 'paripurna';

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

export interface WartaV22Highlight {
  tierKey: AchievementTierKey;
  tierLabel: string;
  count: number;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  title: string;
  desc: string;
  examples: string[];
}

export interface WartaV22Sample {
  title: string;
  tierKey: AchievementTierKey;
  tierLabel: string;
  category: string;
  desc: string;
}

export interface WartaV22Page {
  badge: string;
  subtitle: string;
  headline: string;
  summary: string;
  pillarHeader: string;
  highlights: WartaV22Highlight[];
  catalogHeader: string;
  filterAllLabel: string;
  sampleItems: WartaV22Sample[];
}

export interface WartaV21MechNote {
  tag: string;
  desc: string;
}

export interface WartaV21CardItem {
  name: string;
  group: V21CardGroup;
  categoryLabel: string;
  time: string;
  tierLabel: string;
  statsSummary: string;
  desc: string;
}

export interface WartaV21Page {
  badge: string;
  subtitle: string;
  headline: string;
  summary: string;
  mechNotes: WartaV21MechNote[];
  catalogHeader: string;
  searchPlaceholder: string;
  timePrefix: string;
  filterLabels: Record<'ALL' | V21CardGroup, string>;
  emptyState: string;
  cards: WartaV21CardItem[];
}

export interface WartaExpertSpotlight {
  name: string;
  major: string;
  gimmick: string;
  desc: string;
  badgeBg: string;
  badgeText: string;
}

export interface WartaReleaseClipping {
  tag: string;
  title: string;
  desc: string;
  ctaLabel?: string;
}

export interface WartaReleasePage {
  badge: string;
  authorNote: string;
  headline: string;
  dropCap: string;
  summaryRest: string;
  rosterHeader: string;
  rosterCountSuffix: string;
  experts: WartaExpertSpotlight[];
  clippings: WartaReleaseClipping[];
}

export interface WartaCardPatchNote {
  name: string;
  type: 'BUFF' | 'ADJUST' | 'REWORK';
  param: string;
  before: string;
  after: string;
  reason: string;
}

export interface WartaCardsPage {
  filterPrefix: string;
  filterLabels: Record<'ALL' | 'BUFF' | 'ADJUST' | 'REWORK', string>;
  typeBadges: Record<'BUFF' | 'ADJUST' | 'REWORK', string>;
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
  v22: WartaV22Page;
  v21: WartaV21Page;
  release: WartaReleasePage;
  cards: WartaCardsPage;
  app: WartaAppPage;
}
