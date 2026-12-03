'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const links = [
  { href: '#dopravne-sluzby', label: 'Dopravné služby' },
  { href: '#vozovy-park', label: 'Vozový park' },
  { href: '#vzdelavanie', label: 'Vzdelávanie vodičov' },
  { href: '#prepravny-poriadok', label: 'Prepravný poriadok' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
        <a className="brand-link" href="#top" onClick={() => setOpen(false)}>
          <Image
            src="/images/brand/logo-nav.jpg"
            alt=""
            width={512}
            height={512}
            priority
          />
          <span>JA VÁS NAUČÍM</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="hlavne-menu"
          aria-label={open ? 'Zavrieť menu' : 'Otvoriť menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>

        <nav
          id="hlavne-menu"
          className={`nav${open ? ' is-open' : ''}`}
          aria-label="Hlavné menu"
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
        </nav>
      </div>
    </header>
  )
}
