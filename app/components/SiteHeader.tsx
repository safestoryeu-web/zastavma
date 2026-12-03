'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Dictionary } from '../../lib/i18n/dictionaries'
import { localePath, type Locale } from '../../lib/i18n/config'
import LanguageSwitcher from './LanguageSwitcher'

type Props = {
  locale: Locale
  dict: Dictionary['nav']
}

function sectionHref(locale: Locale, hash: string): string {
  const home = localePath(locale, '/')
  return home === '/' ? hash : `${home}${hash}`
}

export default function SiteHeader({ locale, dict }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const links = [
    { href: sectionHref(locale, '#dopravne-sluzby'), label: dict.services },
    { href: sectionHref(locale, '#vozovy-park'), label: dict.fleet },
    { href: sectionHref(locale, '#vzdelavanie'), label: dict.training },
    { href: sectionHref(locale, '#prepravny-poriadok'), label: dict.rules },
    { href: sectionHref(locale, '#kontakt'), label: dict.contact },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          className="brand-link"
          href={sectionHref(locale, '#top')}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/brand/logo-nav.jpg"
            alt=""
            width={512}
            height={512}
            priority
          />
          <span>JA VÁS NAUČÍM</span>
        </a>

        <nav
          id="hlavne-menu"
          className={`nav${open ? ' is-open' : ''}`}
          aria-label={dict.mainMenu}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="lang-switch lang-switch--mobile">
            <LanguageSwitcher locale={locale} />
          </div>
        </nav>

        <div className="site-header__tools">
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="hlavne-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
