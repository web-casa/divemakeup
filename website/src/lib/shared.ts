import type { Locale } from './i18n';

export const appName = 'Dive Makeup';
export const siteDomain = 'dive.makeup';
export const siteUrl = 'https://dive.makeup';
export const latestVersion = '0.10.0';
export const policyLastUpdated = '2026-12-27';
export const msStoreProductId = '9NDRJ6LKX5BK';
export const supportEmail = 'support@dive.makeup';
export const securityEmail = 'security@dive.makeup';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'web-casa',
  repo: 'divemakeup',
  branch: 'main',
};

export const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
export const releasesUrl = `${repoUrl}/releases`;
export const latestReleaseUrl = `${repoUrl}/releases/tag/v${latestVersion}`;
export const issuesUrl = `${repoUrl}/issues`;
export const discussionsUrl = `${repoUrl}/discussions`;
export const securityAdvisoryUrl = `${repoUrl}/security/advisories/new`;

export function getLocalizedPath(locale: Locale | string, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh') {
    return normalized === '/' ? '/zh' : `/zh${normalized}`;
  }
  return normalized;
}

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const locale = page.locale ?? 'en';
  const segments = [...page.slugs, 'image.png'];
  const encoded = segments.map((s) => encodeURIComponent(s)).join('/');

  return {
    locale,
    segments,
    url: `${docsImageRoute}/${locale}/${encoded}`,
  };
}
