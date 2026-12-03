import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ContactForm from '../components/ContactForm'
import SiteHeader from '../components/SiteHeader'
import { getDictionary } from '../../lib/i18n/dictionaries'
import { isLocale, localePath, type Locale } from '../../lib/i18n/config'

export default function HomePage({
  params,
}: {
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale as Locale
  const dict = getDictionary(locale)
  const rulesHref = localePath(locale, '/prepravny-poriadok')

  return (
    <>
      <SiteHeader locale={locale} dict={dict.nav} />

      <main id="top">
        <section className="hero" aria-label={dict.hero.ariaLabel}>
          <div className="hero__media">
            <Image
              src="/images/trucks/man-front-hero.jpg"
              alt={dict.hero.imageAlt}
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__content">
            <h1 className="hero__title">
              <span>JA VÁS</span>
              <span>NAUČÍM</span>
            </h1>
            <p className="hero__lead">{dict.hero.lead}</p>
            <div className="hero__actions">
              <a className="btn btn-primary" href="#kontakt">
                {dict.hero.ctaFreight}
              </a>
              <a className="btn btn-ghost" href="#vzdelavanie">
                {dict.hero.ctaTraining}
              </a>
            </div>
          </div>
        </section>

        <section className="intro" aria-label={dict.intro.ariaLabel}>
          <div className="container intro__grid">
            <div>
              <span className="section-label">{dict.intro.label}</span>
              <div className="intro__modes" aria-label="Mega / Standard">
                <span>Mega</span>
                <span>Standard</span>
                <span>{dict.intro.modeTrailers}</span>
              </div>
              <h2 className="section-title">{dict.intro.title}</h2>
            </div>
            <p>{dict.intro.text}</p>
          </div>
        </section>

        <section
          id="dopravne-sluzby"
          className="section services"
          aria-labelledby="sluzby-title"
        >
          <div className="container">
            <span className="section-label">{dict.services.label}</span>
            <h2 id="sluzby-title" className="section-title">
              {dict.services.title}
            </h2>
            <p className="section-lead">{dict.services.lead}</p>
            <div className="services__list">
              {dict.services.items.map((service, index) => (
                <article className="service-row" key={service.title}>
                  <span className="service-row__index">0{index + 1}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="vozovy-park"
          className="section fleet"
          aria-labelledby="vozovy-park-title"
        >
          <div className="container">
            <span className="section-label">{dict.fleet.label}</span>
            <h2 id="vozovy-park-title" className="section-title">
              {dict.fleet.title}
            </h2>
            <p className="section-lead">{dict.fleet.lead}</p>
            <div className="fleet__layout">
              <div className="fleet__photos">
                <figure>
                  <Image
                    src="/images/trucks/man-side-wide.jpg"
                    alt={dict.fleet.photoSideAlt}
                    width={1800}
                    height={1200}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </figure>
                <figure>
                  <Image
                    src="/images/trucks/man-front.jpg"
                    alt={dict.fleet.photoFrontAlt}
                    width={2250}
                    height={3000}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </figure>
              </div>
              <ul className="fleet__list">
                {dict.fleet.items.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong>
                    <span>{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="vzdelavanie"
          className="section education"
          aria-labelledby="vzdelavanie-title"
        >
          <div className="container">
            <span className="section-label">{dict.education.label}</span>
            <h2 id="vzdelavanie-title" className="section-title">
              {dict.education.title}
            </h2>
            <p className="section-lead">{dict.education.lead}</p>
            <div className="pillars">
              {dict.education.pillars.map((pillar, index) => (
                <article className="pillar" key={pillar.title}>
                  <span className="pillar__num">0{index + 1}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
            <div className="education__cta">
              <a className="btn btn-primary" href="#kontakt">
                {dict.education.cta}
              </a>
            </div>
          </div>
        </section>

        <section
          id="prepravny-poriadok"
          className="section rules"
          aria-labelledby="poriadok-title"
        >
          <div className="container">
            <span className="section-label">{dict.rules.label}</span>
            <h2 id="poriadok-title" className="section-title">
              {dict.rules.title}
            </h2>
            <div className="rules__box">
              <p>{dict.rules.text}</p>
              <a
                className="btn btn-ghost"
                href="/docs/prepravny-poriadok.pdf"
                download
              >
                {dict.rules.download}
              </a>
              <span className="rules__note">
                {dict.rules.moreInfo}{' '}
                <Link href={rulesHref}>{dict.rules.moreInfoLinkLabel}</Link>.
              </span>
            </div>
          </div>
        </section>

        <section
          id="kontakt"
          className="section contact"
          aria-labelledby="kontakt-title"
        >
          <div className="container">
            <span className="section-label">{dict.contact.label}</span>
            <h2 id="kontakt-title" className="section-title">
              {dict.contact.title}
            </h2>
            <p className="section-lead">{dict.contact.lead}</p>
            <div className="contact__layout">
              <div>
                <dl className="contact__meta">
                  <div>
                    <dt>{dict.contact.company}</dt>
                    <dd>JA VÁS NAUČÍM s. r. o.</dd>
                  </div>
                  <div>
                    <dt>{dict.contact.director}</dt>
                    <dd>{dict.contact.directorName}</dd>
                  </div>
                  <div>
                    <dt>{dict.contact.phone}</dt>
                    <dd>
                      <a href="tel:+421948961793">+421 948 961 793</a>
                    </dd>
                  </div>
                  <div>
                    <dt>{dict.contact.email}</dt>
                    <dd>
                      <a href="mailto:javasnaucim@gmail.com">
                        javasnaucim@gmail.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>{dict.contact.address}</dt>
                    <dd>Sládkovičova 1965/7, 093 02 Hencovce</dd>
                  </div>
                  <div>
                    <dt>{dict.contact.ico}</dt>
                    <dd>57904499</dd>
                  </div>
                  <div>
                    <dt>{dict.contact.dic}</dt>
                    <dd>2123402886</dd>
                  </div>
                  <div>
                    <dt>{dict.contact.icDph}</dt>
                    <dd>SK2123402886</dd>
                  </div>
                </dl>
              </div>
              <ContactForm dict={dict.form} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <Image
              src="/images/brand/logo-nav.jpg"
              alt=""
              width={512}
              height={512}
            />
            <div>
              <strong>JA VÁS NAUČÍM s. r. o.</strong>
              <span>{dict.footer.tagline}</span>
            </div>
          </div>
          <p className="site-footer__legal">
            © {new Date().getFullYear()} JA VÁS NAUČÍM s. r. o. · IČO 57904499 ·
            DIČ 2123402886 · IČ DPH SK2123402886 ·{' '}
            <a href="mailto:javasnaucim@gmail.com">javasnaucim@gmail.com</a> ·
            Sládkovičova 1965/7, 093 02 Hencovce
          </p>
        </div>
      </footer>
    </>
  )
}
