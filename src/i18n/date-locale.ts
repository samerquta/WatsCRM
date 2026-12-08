import { ar, enUS, es, ko, ptBR } from 'date-fns/locale';
import type { Locale } from 'date-fns';

const dateLocales: Record<string, Locale> = { en: enUS, pt: ptBR, es, ko, ar };

/** Normalize extended BCP 47 tags like `ar-u-nu-latn` back to their base code (`ar`). */
export function getBaseLocale(locale: string): string {
  return locale.split('-')[0].toLowerCase();
}

/** True for right-to-left UI locales (currently Arabic). */
export function isRtlLocale(locale: string): boolean {
  return getBaseLocale(locale) === 'ar';
}

/**
 * BCP 47 locale tag for `Intl` / `toLocaleDateString` / `toLocaleString`.
 * Forces Western/Latin digits (`0-9`) in Arabic (`ar-u-nu-latn`) so numbers,
 * timestamps, and KPIs stay crisp and consistent across Arab CRM deployments.
 */
export function getIntlLocale(locale: string): string {
  return isRtlLocale(locale) ? 'ar-u-nu-latn' : locale;
}

/** Match date-fns labels to the app catalogue, including Brazilian Portuguese and Arabic. */
export function getDateLocale(locale: string): Locale {
  return dateLocales[locale] ?? dateLocales[getBaseLocale(locale)] ?? enUS;
}
