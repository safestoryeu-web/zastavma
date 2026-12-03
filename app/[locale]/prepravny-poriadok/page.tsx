import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary } from '../../../lib/i18n/dictionaries'
import { isLocale, localePath, type Locale } from '../../../lib/i18n/config'

export function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Metadata {
  if (!isLocale(params.locale)) {
    return {}
  }
  const dict = getDictionary(params.locale)
  return {
    title: dict.rulesPage.title,
    description: dict.rulesPage.description,
  }
}

export default function PrepravnyPoriadokPage({
  params,
}: {
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale as Locale
  const dict = getDictionary(locale)

  return (
    <main className="section" style={{ minHeight: '100svh' }}>
      <div className="container" style={{ maxWidth: '42rem' }}>
        <p style={{ marginBottom: '1rem' }}>
          <Link href={localePath(locale, '/')}>{dict.rulesPage.back}</Link>
        </p>
        <span className="section-label">{dict.rules.label}</span>
        <h1 className="section-title">{dict.rules.title}</h1>
        <div className="rules__box">
          <p>{dict.rulesPage.text}</p>
          <a
            className="btn btn-ghost"
            href="/docs/prepravny-poriadok.pdf"
            download
          >
            {dict.rules.download}
          </a>
          <span className="rules__note">
            JA VÁS NAUČÍM s. r. o. · IČO 57904499 · Sládkovičova 1965/7, 093 02
            Hencovce
          </span>
        </div>
      </div>
    </main>
  )
}
