import type { Locale as DocsLocale } from './i18n';

export const SITE_LOCALES = ['en', 'zh', 'zh-tw', 'ja', 'de', 'ko', 'es', 'fr'] as const;
export type SiteLocale = (typeof SITE_LOCALES)[number];

export interface SiteLocaleMeta {
  code: SiteLocale;
  bcp47: string;
  nativeLabel: string;
  shortLabel: string;
  href: string;
  docsLocale: DocsLocale;
  docsHref: string;
  privacyHref: string;
  supportHref: string;
  skillsHref: string;
  winScreenshotLocale: 'en' | 'zh';
}

export const SITE_LOCALE_META: Record<SiteLocale, SiteLocaleMeta> = {
  en: {
    code: 'en',
    bcp47: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    href: '/',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/privacy',
    supportHref: '/support',
    skillsHref: '/skills',
    winScreenshotLocale: 'en',
  },
  zh: {
    code: 'zh',
    bcp47: 'zh-CN',
    nativeLabel: '简体中文',
    shortLabel: '简中',
    href: '/zh',
    docsLocale: 'zh',
    docsHref: '/zh/docs',
    privacyHref: '/zh/privacy',
    supportHref: '/zh/support',
    skillsHref: '/zh/skills',
    winScreenshotLocale: 'zh',
  },
  'zh-tw': {
    code: 'zh-tw',
    bcp47: 'zh-TW',
    nativeLabel: '繁體中文',
    shortLabel: '繁中',
    href: '/zh-tw',
    docsLocale: 'zh',
    docsHref: '/zh/docs',
    privacyHref: '/zh-tw/privacy',
    supportHref: '/zh-tw/support',
    skillsHref: '/zh-tw/skills',
    winScreenshotLocale: 'zh',
  },
  ja: {
    code: 'ja',
    bcp47: 'ja',
    nativeLabel: '日本語',
    shortLabel: 'JA',
    href: '/ja',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/ja/privacy',
    supportHref: '/ja/support',
    skillsHref: '/ja/skills',
    winScreenshotLocale: 'en',
  },
  de: {
    code: 'de',
    bcp47: 'de',
    nativeLabel: 'Deutsch',
    shortLabel: 'DE',
    href: '/de',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/de/privacy',
    supportHref: '/de/support',
    skillsHref: '/de/skills',
    winScreenshotLocale: 'en',
  },
  ko: {
    code: 'ko',
    bcp47: 'ko',
    nativeLabel: '한국어',
    shortLabel: 'KO',
    href: '/ko',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/ko/privacy',
    supportHref: '/ko/support',
    skillsHref: '/ko/skills',
    winScreenshotLocale: 'en',
  },
  es: {
    code: 'es',
    bcp47: 'es',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    href: '/es',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/es/privacy',
    supportHref: '/es/support',
    skillsHref: '/es/skills',
    winScreenshotLocale: 'en',
  },
  fr: {
    code: 'fr',
    bcp47: 'fr',
    nativeLabel: 'Français',
    shortLabel: 'FR',
    href: '/fr',
    docsLocale: 'en',
    docsHref: '/docs',
    privacyHref: '/fr/privacy',
    supportHref: '/fr/support',
    skillsHref: '/fr/skills',
    winScreenshotLocale: 'en',
  },
};

export function isSiteLocale(value: string): value is SiteLocale {
  return (SITE_LOCALES as readonly string[]).includes(value);
}

export function toDocsLocale(lang: SiteLocale): DocsLocale {
  return SITE_LOCALE_META[lang].docsLocale;
}

export function getHomeAlternates(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const meta = SITE_LOCALE_META[locale];
    out[meta.bcp47] = meta.href;
  }
  out['x-default'] = '/';
  return out;
}

export function getPrivacyAlternates(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const meta = SITE_LOCALE_META[locale];
    out[meta.bcp47] = meta.privacyHref;
  }
  out['x-default'] = '/privacy';
  return out;
}

export function getSupportAlternates(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const meta = SITE_LOCALE_META[locale];
    out[meta.bcp47] = meta.supportHref;
  }
  out['x-default'] = '/support';
  return out;
}

export function getSkillsAlternates(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const meta = SITE_LOCALE_META[locale];
    out[meta.bcp47] = meta.skillsHref;
  }
  out['x-default'] = '/skills';
  return out;
}

export function getSkillDetailHref(locale: SiteLocale, slug: string): string {
  return `${SITE_LOCALE_META[locale].skillsHref}/${slug}`;
}

export function getSkillDetailAlternates(slug: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const meta = SITE_LOCALE_META[locale];
    out[meta.bcp47] = getSkillDetailHref(locale, slug);
  }
  out['x-default'] = `/skills/${slug}`;
  return out;
}
