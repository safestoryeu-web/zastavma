import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Oswald, Source_Sans_3 } from 'next/font/google'
import { getDictionary } from '../../lib/i18n/dictionaries'
import { isLocale, locales, type Locale } from '../../lib/i18n/config'
import '../globals.css'

const display = Oswald({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
})

const body = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  weight: ['400', '600', '700'],
})

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Metadata {
  if (!isLocale(params.locale)) {
    return {}
  }
  const dict = getDictionary(params.locale)
  const ogLocale =
    params.locale === 'sk'
      ? 'sk_SK'
      : params.locale === 'de'
        ? 'de_DE'
        : 'en_GB'

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.ogDescription,
      locale: ogLocale,
      type: 'website',
    },
  }
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale as Locale

  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
