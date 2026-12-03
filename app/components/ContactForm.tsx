'use client'

import { FormEvent, useState } from 'react'
import type { Dictionary } from '../../lib/i18n/dictionaries'

const COMPANY_EMAIL = 'javasnaucim@gmail.com'
const PHONE_DISPLAY = '+421 948 961 793'
const PHONE_HREF = 'tel:+421948961793'

type Props = {
  dict: Dictionary['form']
}

export default function ContactForm({ dict }: Props) {
  const [status, setStatus] = useState<'idle' | 'ready'>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const topic = String(data.get('topic') || '').trim()
    const message = String(data.get('message') || '').trim()

    const topicLabel =
      topic === 'preprava'
        ? dict.topics.freight
        : topic === 'skolenie'
          ? dict.topics.training
          : dict.topics.other

    const subject = encodeURIComponent(
      `JaVasNaucim – ${topicLabel || dict.mailSubject} (${name || dict.noName})`
    )
    const body = encodeURIComponent(
      [
        `${dict.mailName}: ${name || '—'}`,
        `${dict.mailReply}: ${email || '—'}`,
        `${dict.mailTopic}: ${topicLabel || '—'}`,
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
        {dict.name}
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        {dict.email}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {dict.topic}
        <select name="topic" defaultValue="preprava" required>
          <option value="preprava">{dict.topics.freight}</option>
          <option value="skolenie">{dict.topics.training}</option>
          <option value="ine">{dict.topics.other}</option>
        </select>
      </label>
      <label>
        {dict.message}
        <textarea
          name="message"
          required
          placeholder={dict.placeholder}
        />
      </label>
      <div className="contact-form__actions">
        <button type="submit" className="btn btn-primary">
          {dict.submit}
        </button>
        <p className="contact-form__note">
          {dict.noteBefore}{' '}
          <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>.{' '}
          {dict.notePhone}{' '}
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      </div>
      {status === 'ready' && (
        <p className="contact-form__note" role="status">
          {dict.fallback}{' '}
          <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a> /{' '}
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      )}
    </form>
  )
}
