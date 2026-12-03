import type { Metadata } from 'next'
import { Oswald, Source_Sans_3 } from 'next/font/google'
import './globals.css'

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

export const metadata: Metadata = {
  title: 'JA VÁS NAUČÍM | JaVasNaucim',
  description:
    'Medzinárodná a vnútroštátna kamiónová doprava. Praktické školenia a mentoring vodičov z európskych ciest.',
  openGraph: {
    title: 'JA VÁS NAUČÍM | JaVasNaucim',
    description:
      'Spoľahlivá kamiónová doprava a praktické vzdelávanie vodičov.',
    locale: 'sk_SK',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sk" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
