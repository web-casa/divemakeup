import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { i18nUI } from '@/lib/i18n';
import { appName, siteUrl } from '@/lib/shared';
import {
  SITE_LOCALES,
  SITE_LOCALE_META,
  isSiteLocale,
  toDocsLocale,
  getHomeAlternates,
} from '@/lib/site-locales';
import { getHomeCopy } from '@/lib/home-i18n';
import { StaticSearchDialog } from '@/components/static-search-dialog';
import { fontVariablesClassName } from '@/lib/fonts';
import '../global.css';

export function generateStaticParams() {
  return SITE_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = isSiteLocale(lang) ? lang : 'en';
  const meta = SITE_LOCALE_META[safeLang];
  const copy = getHomeCopy(safeLang);
  const ogLang = meta.docsLocale;
  const canonicalUrl = meta.href === '/' ? siteUrl : `${siteUrl}${meta.href}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: copy.metaTitle,
      template: `%s | ${appName}`,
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
      canonical: meta.href,
      languages: getHomeAlternates(),
    },
  };
}

export default async function LangLayout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();
  const meta = SITE_LOCALE_META[lang];
  const docsLocale = toDocsLocale(lang);

  return (
    <html
      lang={meta.bcp47}
      className={fontVariablesClassName}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <RootProvider
          i18n={i18nUI.provider(docsLocale)}
          search={{
            SearchDialog: StaticSearchDialog,
          }}
          theme={{
            defaultTheme: 'light',
            enableSystem: false,
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
