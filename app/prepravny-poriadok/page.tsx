import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Prepravný poriadok | JA VÁS NAUČÍM',
  description: 'Prepravný poriadok JaVasNaucim – dokument pripravujeme.',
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
            Dokument pripravujeme. Oficiálny prepravný poriadok bude zverejnený
            po doplnení právnych podkladov.
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            disabled
            aria-disabled="true"
          >
            Stiahnuť PDF
          </button>
          <span className="rules__note">
            Placeholder stránka – súbor a text doplníme neskôr.
          </span>
        </div>
      </div>
    </main>
  )
}
