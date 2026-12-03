'use client'

import { FormEvent, useState } from 'react'

const COMPANY_EMAIL = 'javasnaucim@gmail.com'
const PHONE_DISPLAY = '+421 948 961 793'
const PHONE_HREF = 'tel:+421948961793'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'ready'>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const topic = String(data.get('topic') || '').trim()
    const message = String(data.get('message') || '').trim()

    const subject = encodeURIComponent(
      `JaVasNaucim – ${topic || 'dopyt'} (${name || 'bez mena'})`
    )
    const body = encodeURIComponent(
      [
        `Meno: ${name || '—'}`,
        `E-mail na odpoveď: ${email || '—'}`,
        `Téma: ${topic || '—'}`,
        '',
        message || '—',
      ].join('\n')
    )

    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`
    setStatus('ready')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Meno
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Téma
        <select name="topic" defaultValue="preprava" required>
          <option value="preprava">Objednať prepravu</option>
          <option value="skolenie">Školenie / konzultácia</option>
          <option value="ine">Iné</option>
        </select>
      </label>
      <label>
        Správa
        <textarea
          name="message"
          required
          placeholder="Stručne popíšte dopyt, termín alebo lokalitu…"
        />
      </label>
      <div className="contact-form__actions">
        <button type="submit" className="btn btn-primary">
          Odoslať dopyt
        </button>
        <p className="contact-form__note">
          Formulár otvorí e-mail na{' '}
          <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>. Preferujete
          telefonát?{' '}
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      </div>
      {status === 'ready' && (
        <p className="contact-form__note" role="status">
          Ak sa e-mail neotvoril, napíšte na{' '}
          <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a> alebo
          zavolajte na <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      )}
    </form>
  )
}
