'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  defaultLocale,
  localeLabels,
  locales,
  type Locale,
} from '../../lib/i18n/config'

function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return '/'
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1) || '/'
    }
  }
  return pathname || '/'
}

function hrefForLocale(locale: Locale, pathname: string): string {
  const bare = stripLocalePrefix(pathname)
  if (locale === defaultLocale) {
    return bare
  }
  return bare === '/' ? `/${locale}` : `/${locale}${bare}`
}

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/'

  return (
    <div className="lang-switch" role="navigation" aria-label="Language">
      {locales.map((code, index) => (
        <span key={code} className="lang-switch__item">
          {index > 0 && (
            <span className="lang-switch__sep" aria-hidden="true">
              |
            </span>
          )}
          {code === locale ? (
            <span className="lang-switch__current" aria-current="true">
              {localeLabels[code]}
            </span>
          ) : (
            <Link
              href={hrefForLocale(code, pathname)}
              hrefLang={code}
              className="lang-switch__link"
            >
              {localeLabels[code]}
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}
