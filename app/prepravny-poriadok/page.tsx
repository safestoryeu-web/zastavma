import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Prepravný poriadok | JA VÁS NAUČÍM',
  description:
    'Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o. – dokument na stiahnutie.',
}

export default function PrepravnyPoriadokPage() {
  return (
    <main className="section" style={{ minHeight: '100svh' }}>
      <div className="container" style={{ maxWidth: '42rem' }}>
        <p style={{ marginBottom: '1rem' }}>
          <Link href="/">← Späť na úvod</Link>
        </p>
        <span className="section-label">Dokumenty</span>
        <h1 className="section-title">Prepravný poriadok</h1>
        <div className="rules__box">
          <p>
            Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o. je
            zverejnený vo formáte PDF.
          </p>
          <a
            className="btn btn-ghost"
            href="/docs/prepravny-poriadok.pdf"
            download
          >
            Stiahnuť PDF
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
