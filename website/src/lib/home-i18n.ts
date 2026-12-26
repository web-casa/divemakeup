import type { SiteLocale } from './site-locales';
import type { HomeLocaleCopy } from './home-i18n-types';
import { HOME_COPY_A } from './home-i18n-a';
import { HOME_COPY_B } from './home-i18n-b';

export type { HomeLocaleCopy };

export const HOME_COPY: Record<SiteLocale, HomeLocaleCopy> = {
  ...HOME_COPY_A,
  ...HOME_COPY_B,
};

export function getHomeCopy(locale: SiteLocale): HomeLocaleCopy {
  return HOME_COPY[locale];
}
