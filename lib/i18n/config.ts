export const locales = ['sk', 'en', 'de'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'sk'

export const localeLabels: Record<Locale, string> = {
  sk: 'SK',
  en: 'EN',
  de: 'DE',
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

/** Path prefix for links: SK has no prefix, EN/DE use /en or /de */
export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) {
    return normalized === '/' ? '/' : normalized
  }
  if (normalized === '/') return `/${locale}`
  return `/${locale}${normalized}`
}
