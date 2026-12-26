import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { siteUrl } from '@/lib/shared';
import { SITE_LOCALES, SITE_LOCALE_META, getSkillDetailHref } from '@/lib/site-locales';
import { getAllSkillSlugs } from '@/lib/skills-registry';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const homeLanguages: Record<string, string> = {};
  for (const code of SITE_LOCALES) {
    const m = SITE_LOCALE_META[code];
    homeLanguages[m.bcp47] = m.href === '/' ? siteUrl : `${siteUrl}${m.href}`;
  }

  const entries: MetadataRoute.Sitemap = SITE_LOCALES.map((code) => {
    const m = SITE_LOCALE_META[code];
    return {
      url: m.href === '/' ? siteUrl : `${siteUrl}${m.href}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: code === 'en' ? 1.0 : 0.9,
      alternates: {
        languages: homeLanguages,
      },
    };
  });

  const privacyLanguages: Record<string, string> = {};
  const supportLanguages: Record<string, string> = {};
  const skillsLanguages: Record<string, string> = {};
  for (const code of SITE_LOCALES) {
    const m = SITE_LOCALE_META[code];
    privacyLanguages[m.bcp47] = `${siteUrl}${m.privacyHref}`;
    supportLanguages[m.bcp47] = `${siteUrl}${m.supportHref}`;
    skillsLanguages[m.bcp47] = `${siteUrl}${m.skillsHref}`;
  }

  for (const code of SITE_LOCALES) {
    const m = SITE_LOCALE_META[code];
    entries.push({
      url: `${siteUrl}${m.privacyHref}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: code === 'en' ? 0.85 : 0.75,
      alternates: {
        languages: privacyLanguages,
      },
    });
    entries.push({
      url: `${siteUrl}${m.supportHref}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: code === 'en' ? 0.85 : 0.75,
      alternates: {
        languages: supportLanguages,
      },
    });
    entries.push({
      url: `${siteUrl}${m.skillsHref}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: code === 'en' ? 0.88 : 0.78,
      alternates: {
        languages: skillsLanguages,
      },
    });
  }

  const skillSlugs = getAllSkillSlugs();
  for (const slug of skillSlugs) {
    const detailLanguages: Record<string, string> = {};
    for (const code of SITE_LOCALES) {
      const m = SITE_LOCALE_META[code];
      detailLanguages[m.bcp47] = `${siteUrl}${getSkillDetailHref(code, slug)}`;
    }
    for (const code of SITE_LOCALES) {
      entries.push({
        url: `${siteUrl}${getSkillDetailHref(code, slug)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: code === 'en' ? 0.82 : 0.72,
        alternates: {
          languages: detailLanguages,
        },
      });
    }
  }

  const enPages = source.getPages('en');
  for (const page of enPages) {
    const zhPage = source.getPage(page.slugs, 'zh');
    const enUrl = `${siteUrl}${page.url}`;
    const zhUrl = zhPage ? `${siteUrl}${zhPage.url}` : undefined;

    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: page.slugs.length === 0 ? 0.9 : 0.8,
      alternates: zhUrl
        ? {
            languages: {
              en: enUrl,
              'zh-CN': zhUrl,
            },
          }
        : undefined,
    });

    if (zhUrl) {
      entries.push({
        url: zhUrl,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: page.slugs.length === 0 ? 0.85 : 0.75,
        alternates: {
          languages: {
            en: enUrl,
            'zh-CN': zhUrl,
          },
        },
      });
    }
  }

  return entries;
}
