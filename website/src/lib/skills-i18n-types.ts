import type { SiteLocale } from './site-locales';

export type SkillCategory = 'design-media' | 'dev-ops' | 'productivity';
export type SkillSourceKind = 'starter' | 'catalog';

export interface LocalizedSkillStep {
  title: string;
  instruction: string;
  cueLabel: string;
  verifyHint: string;
  shortcutMac?: string;
  shortcutWin?: string;
}

export interface LocalizedSkillCopy {
  title: string;
  summary: string;
  appLabel: string;
  whenToUse: string;
  triggerExample: string;
  compatibility: string;
  prerequisites: string[];
  steps: LocalizedSkillStep[];
}

export type LocalizedSkillCatalogMap = Record<string, LocalizedSkillCopy>;

export interface SkillsDetailUiCopy {
  backToCatalogLabel: string;
  homeLabel: string;
  skillsLabel: string;
  copySkillIdLabel: string;
  copiedSkillIdLabel: string;
  downloadSkillLabel: string;
  viewRawLabel: string;
  englishPayloadNote: string;
  whenToUseHeading: string;
  triggerExampleLabel: string;
  copyPromptLabel: string;
  copiedPromptLabel: string;
  prerequisitesHeading: string;
  compatibilityLabel: string;
  parametersHeading: string;
  defaultValueLabel: string;
  allowedValuesLabel: string;
  walkthroughHeading: string;
  walkthroughSubtitle: string;
  osHintLabel: string;
  stepLabel: (n: number) => string;
  visualCueLabel: string;
  verifyLabel: string;
  shortcutLabel: string;
  cueKindLabels: Record<'spotlight' | 'ghost_cursor' | 'step_card' | 'callout', string>;
  installHeading: string;
  starterReadyTitle: string;
  starterReadyBody: string;
  installTabApp: string;
  installTabManual: string;
  appInstallSteps: [string, string, string];
  manualInstallIntro: string;
  manualInstallPathLabel: string;
  copyCommandLabel: string;
  copiedCommandLabel: string;
  safetyHeading: string;
  safetyBullets: string[];
  auditAccordionTitle: string;
  rawSourceAccordionTitle: string;
  copySourceLabel: string;
  copiedSourceLabel: string;
  manifestLinkLabel: string;
  sha256Label: string;
  licenseLabel: string;
  executionModeLabel: string;
  riskCeilingLabel: string;
  readOnlyValue: string;
  relatedHeading: string;
  browseAllLabel: string;
  metaTitleSuffix: string;
}

export interface SkillsUiCopy {
  metaTitle: string;
  metaDescription: string;
  heroLine1: string;
  heroLine2: string;
  subtitle: string;
  heroMeta: (total: number, starterCount: number, catalogCount: number) => string;
  allCategoriesLabel: string;
  categoryLabels: Record<SkillCategory, string>;
  sourceAllLabel: string;
  sourceStarterLabel: string;
  sourceCatalogLabel: string;
  sourceStarterBadge: string;
  sourceCatalogBadge: string;
  searchPlaceholder: string;
  allOsLabel: string;
  clearSearchLabel: string;
  resultsCount: (shown: number, total: number) => string;
  emptyTitle: string;
  emptyBody: string;
  resetLabel: string;
  stepsCount: (n: number) => string;
  viewDetailsLabel: string;
  installTitle: string;
  installSubtitle: string;
  installStep1Title: string;
  installStep1Body: string;
  installStep2Title: string;
  installStep2Body: string;
  getAppLabel: string;
  docsLabel: string;
  contributeTitle: string;
  contributeBody: string;
  contributeDocsLabel: string;
  contributeGithubLabel: string;
  verifySectionTitle: string;
  verifySectionSubtitle: string;
  verifyItem1Title: string;
  verifyItem1Intro: string;
  keyIdLabel: string;
  seqLabel: string;
  generatedLabel: string;
  expiresLabel: string;
  publicKeyLabel: string;
  registryFilesLabel: string;
  verifyItem2Title: string;
  verifyItem2Body: string;
  privacyLinkLabel: string;
  detail: SkillsDetailUiCopy;
}

export type SkillsUiCopyMap = Record<SiteLocale, SkillsUiCopy>;
