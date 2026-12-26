'use client';

import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import type { SiteLocale } from '@/lib/site-locales';
import { getDefaultLocaleHref } from '@/lib/site-nav-i18n';

interface ComplianceShellProps {
  locale: SiteLocale;
  activePage: 'privacy' | 'support' | 'skills';
  localeHrefBuilder?: (code: SiteLocale) => string;
  localeHrefs?: Partial<Record<SiteLocale, string>>;
  children: ReactNode;
}

export function ComplianceShell({
  locale,
  activePage,
  localeHrefBuilder,
  localeHrefs,
  children,
}: ComplianceShellProps) {
  const resolvedLocaleHrefBuilder =
    localeHrefBuilder ??
    (localeHrefs
      ? (code: SiteLocale) => localeHrefs[code] ?? getDefaultLocaleHref(code, activePage)
      : undefined);

  return (
    <div className="flex min-h-screen flex-col bg-[#eceae4] text-[#141821] selection:bg-[#1b5cff]/18 selection:text-[#141821] dark:bg-[#12151c] dark:text-[#f2f4f8] dark:selection:bg-[#5b8eff]/30 dark:selection:text-white">
      <SiteHeader
        locale={locale}
        activePage={activePage}
        localeHrefBuilder={resolvedLocaleHrefBuilder}
      />

      <main className="flex-1">{children}</main>

      <SiteFooter
        locale={locale}
        activePage={activePage}
        localeHrefBuilder={resolvedLocaleHrefBuilder}
      />
    </div>
  );
}
