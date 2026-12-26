import type { Metadata } from 'next';
import { appName, siteUrl } from './shared';
import {
  SITE_LOCALE_META,
  getPrivacyAlternates,
  getSkillDetailAlternates,
  getSkillDetailHref,
  getSkillsAlternates,
  getSupportAlternates,
  type SiteLocale,
} from './site-locales';
import { PRIVACY_POLICY_COPY } from './privacy-content';
import { SUPPORT_PAGE_COPY } from './support-content';
import { SKILLS_UI_COPY, getLocalizedSkillDetail } from './skills-registry';

export function buildPrivacyMetadata(locale: SiteLocale): Metadata {
  const meta = SITE_LOCALE_META[locale];
  const copy = PRIVACY_POLICY_COPY[locale];
  const canonicalPath = meta.privacyHref;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogLang = meta.docsLocale;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: copy.metaTitle,
    },
    description: copy.metaDescription,
    applicationName: appName,
    openGraph: {
      type: 'article',
      siteName: appName,
      locale: meta.bcp47.replace('-', '_'),
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: `/og/site/${ogLang}/image.png`,
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`/og/site/${ogLang}/image.png`],
    },
    alternates: {
      canonical: canonicalPath,
      languages: getPrivacyAlternates(),
    },
  };
}

export function buildSupportMetadata(locale: SiteLocale): Metadata {
  const meta = SITE_LOCALE_META[locale];
  const copy = SUPPORT_PAGE_COPY[locale];
  const canonicalPath = meta.supportHref;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogLang = meta.docsLocale;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: copy.metaTitle,
    },
    description: copy.metaDescription,
    applicationName: appName,
    openGraph: {
      type: 'website',
      siteName: appName,
      locale: meta.bcp47.replace('-', '_'),
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: `/og/site/${ogLang}/image.png`,
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`/og/site/${ogLang}/image.png`],
    },
    alternates: {
      canonical: canonicalPath,
      languages: getSupportAlternates(),
    },
  };
}

export function buildSkillsMetadata(locale: SiteLocale): Metadata {
  const meta = SITE_LOCALE_META[locale];
  const copy = SKILLS_UI_COPY[locale];
  const canonicalPath = meta.skillsHref;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogLang = meta.docsLocale;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: copy.metaTitle,
    },
    description: copy.metaDescription,
    applicationName: appName,
    openGraph: {
      type: 'website',
      siteName: appName,
      locale: meta.bcp47.replace('-', '_'),
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: `/og/site/${ogLang}/image.png`,
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [`/og/site/${ogLang}/image.png`],
    },
    alternates: {
      canonical: canonicalPath,
      languages: getSkillsAlternates(),
    },
  };
}

export function buildSkillDetailMetadata(locale: SiteLocale, slug: string): Metadata {
  const meta = SITE_LOCALE_META[locale];
  const uiCopy = SKILLS_UI_COPY[locale];
  const detail = getLocalizedSkillDetail(locale, slug);
  if (!detail) {
    return buildSkillsMetadata(locale);
  }

  const canonicalPath = getSkillDetailHref(locale, slug);
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogLang = meta.docsLocale;
  const fullTitle = `${detail.title} — ${uiCopy.detail.metaTitleSuffix}`;
  const description = detail.summary;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: fullTitle,
    },
    description,
    applicationName: appName,
    openGraph: {
      type: 'article',
      siteName: appName,
      locale: meta.bcp47.replace('-', '_'),
      title: fullTitle,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `/og/site/${ogLang}/image.png`,
          width: 1200,
          height: 630,
          alt: detail.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`/og/site/${ogLang}/image.png`],
    },
    alternates: {
      canonical: canonicalPath,
      languages: getSkillDetailAlternates(slug),
    },
  };
}
