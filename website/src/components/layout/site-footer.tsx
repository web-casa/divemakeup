import Link from 'next/link';
import { BrandLogo } from '@/components/brand-logo';
import { latestReleaseUrl, latestVersion, repoUrl } from '@/lib/shared';
import {
  SITE_LOCALES,
  SITE_LOCALE_META,
  type SiteLocale,
} from '@/lib/site-locales';
import {
  SITE_NAV_COPY,
  getDefaultLocaleHref,
  type SiteActivePage,
} from '@/lib/site-nav-i18n';

export interface SiteFooterProps {
  locale: SiteLocale;
  activePage: SiteActivePage;
  localeHrefBuilder?: (code: SiteLocale) => string;
}

export function SiteFooter({ locale, activePage, localeHrefBuilder }: SiteFooterProps) {
  const meta = SITE_LOCALE_META[locale];
  const copy = SITE_NAV_COPY[locale];

  const targetHrefForLocale = (code: SiteLocale) =>
    localeHrefBuilder ? localeHrefBuilder(code) : getDefaultLocaleHref(code, activePage);

  return (
    <footer className="border-t border-[#d5d1c8] bg-[#e5e2da]/75 px-5 py-12 sm:px-6 dark:border-[#242b3a] dark:bg-[#0f1218]">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link href={meta.href} className="flex items-center gap-2.5">
            <BrandLogo className="h-8 w-8 shrink-0 drop-shadow-[0_3px_8px_rgba(27,92,255,0.16)]" />
            <span className="text-[15px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
              Dive Makeup v{latestVersion}
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-medium text-[#4e5666] dark:text-[#9ba4b5]">
            <Link href={meta.docsHref} className="transition hover:text-[#141821] dark:hover:text-white">
              {copy.footer.docs}
            </Link>
            <Link
              href={meta.skillsHref}
              className={
                activePage === 'skills'
                  ? 'font-semibold text-[#1b5cff] dark:text-[#7aa8ff]'
                  : 'transition hover:text-[#141821] dark:hover:text-white'
              }
            >
              {copy.footer.skills}
            </Link>
            <Link
              href={meta.privacyHref}
              className={
                activePage === 'privacy'
                  ? 'font-semibold text-[#1b5cff] dark:text-[#7aa8ff]'
                  : 'transition hover:text-[#141821] dark:hover:text-white'
              }
            >
              {copy.footer.privacy}
            </Link>
            <Link
              href={meta.supportHref}
              className={
                activePage === 'support'
                  ? 'font-semibold text-[#1b5cff] dark:text-[#7aa8ff]'
                  : 'transition hover:text-[#141821] dark:hover:text-white'
              }
            >
              {copy.footer.support}
            </Link>
            <a
              href={latestReleaseUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#141821] dark:hover:text-white"
            >
              {copy.footer.releases}
            </a>
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#141821] dark:hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://www.aat.ee/projects/dive-makeup"
            target="_blank"
            rel="noopener"
            title="aat.ee Top 1 Daily Winner"
            className="inline-flex transition hover:opacity-90"
          >
            <img
              src="https://www.aat.ee/images/badges/top1-light.svg"
              alt="aat.ee Top 1 Daily Winner"
              width={150}
              height={44}
              className="block h-[44px] w-auto dark:hidden"
            />
            <img
              src="https://www.aat.ee/images/badges/top1-dark.svg"
              alt="aat.ee Top 1 Daily Winner"
              width={150}
              height={44}
              className="hidden h-[44px] w-auto dark:block"
            />
          </a>
          <a
            href="https://hicyou.com"
            target="_blank"
            rel="dofollow"
            title="Featured on HiCyou"
            className="inline-flex transition hover:opacity-90"
          >
            <img
              src="https://hicyou.com/badge/featured-light.svg"
              alt="Featured on HiCyou"
              width={150}
              height={44}
              className="block h-[44px] w-auto dark:hidden"
            />
            <img
              src="https://hicyou.com/badge/featured-dark.svg"
              alt="Featured on HiCyou"
              width={150}
              height={44}
              className="hidden h-[44px] w-auto dark:block"
            />
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#d3cfc6] pt-5 text-[12.5px] dark:border-[#232938]">
          {SITE_LOCALES.map((code) => {
            const item = SITE_LOCALE_META[code];
            return (
              <Link
                key={code}
                href={targetHrefForLocale(code)}
                className={
                  code === locale
                    ? 'font-semibold text-[#1b5cff] dark:text-[#7aa8ff]'
                    : 'text-[#5a6272] transition hover:text-[#141821] dark:text-[#8c96a8] dark:hover:text-white'
                }
              >
                {item.nativeLabel}
              </Link>
            );
          })}
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed text-[#6b7384] dark:text-[#778196]">
          {copy.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
