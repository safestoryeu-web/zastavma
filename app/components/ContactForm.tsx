'use client'

import { FormEvent, useState } from 'react'

const PLACEHOLDER_EMAIL = '[e-mail]'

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

    // Placeholder recipient until Martin poskytne reálny e-mail.
    window.location.href = `mailto:${PLACEHOLDER_EMAIL}?subject=${subject}&body=${body}`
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
          Formulár otvorí e-mailového klienta na adresu {PLACEHOLDER_EMAIL}.
          Kontaktné údaje doplníme.
        </p>
      </div>
      {status === 'ready' && (
        <p className="contact-form__note" role="status">
          Ak sa e-mail neotvoril, skopírujte správu a odošlite ju neskôr na
          doplnený kontakt.
        </p>
      )}
    </form>
  )
}
