import Image from 'next/image'
import Link from 'next/link'
import ContactForm from './components/ContactForm'
import SiteHeader from './components/SiteHeader'

const services = [
  {
    title: 'Ťahanie návesov – Mega aj Standard',
    text: 'Vďaka nízkej svetlej výške podvozka (Mega / Low-deck) a výškovo nastaviteľnej točni sme plne flexibilní pre ťahanie veľkoobjemových Mega návesov (3 m) aj štandardných návesov.',
  },
  {
    title: 'Ťahanie prívesov',
    text: 'Vozidlo je vybavené zadným spájacím zariadením (ťažným závesom) na prepravu a preťahovanie prívesov.',
  },
  {
    title: 'Medzinárodná a vnútroštátna doprava',
    text: 'Spoľahlivá preprava paletového tovaru, zvitkov a priemyselných zásielok (FTL / dokládky) s online GPS sledovaním a presným dodržiavaním termínov.',
  },
]

const fleet = [
  {
    label: 'Ťahač',
    value:
      'MAN TGX 18.520 Mega (Low-deck), Euro 6e, 382 kW / 520 k, automatizovaná 14-stupňová prevodovka MAN TipMatic 14',
  },
  {
    label: 'Spájacie zariadenia',
    value:
      'Výškovo nastaviteľná točňa (kompatibilita pre Mega aj Standard návesy) a zadný ťažný záves',
  },
  {
    label: 'Telematika a GPS',
    value: 'Nepretržitý online monitoring polohy a správa vozidla cez systém MAN RIO',
  },
  {
    label: 'Mýtny systém',
    value: 'Európska palubná jednotka Eurowag EVA pre plynulé prejazdy v rámci EÚ',
  },
  {
    label: 'Poistenie',
    value:
      'PZP, havarijné poistenie a poistenie zodpovednosti cestného dopravcu (CMR)',
  },
]

const pillars = [
  {
    title: 'Praktický tréning a post-autoškolový výcvik',
    text: 'Zdokonaľovacie a kondičné jazdy pre vodičov osobných automobilov, dodávok aj nákladných vozidiel. Zameriavame sa na defenzívnu jazdu, úspornú prevádzku (eco-driving), zvládanie krízových situácií a bezpečné cúvanie či manévrovanie v stiesnených podmienkach.',
  },
  {
    title: 'Gurtňovanie, AETR a tachografy v praxi',
    text: 'Odborné školenia a konzultácie zo skutočnej dopravnej praxe – pravidlá správneho upevňovania a rozloženia nákladu, dodržiavanie sociálnej legislatívy (Nariadenie 561/2006 / AETR, časy jazdy a odpočinku) a efektívne plánovanie trás.',
  },
  {
    title: 'Asistenčná a komunikačná podpora v teréne',
    text: 'Konzultačná a komunikačná asistencia pre vodičov na cestách v SR aj v zahraničí – pomoc pri riešení prevádzkových situácií na nakládkach, vykládkach a parkoviskách v EÚ.',
  },
  {
    title: 'Vzdelávací obsah z reálnej premávky',
    text: 'Tvorba inštruktážnych a analytických videozáznamov so zameraním na bezpečnosť, prevenciu nehôd a osvetu v cestnej doprave.',
  },
]

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="hero" aria-label="Úvod">
          <div className="hero__media">
            <Image
              src="/images/trucks/man-front-hero.jpg"
              alt="Biely ťahač MAN TGX – pohľad spredu"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__content">
            <p className="section-label" style={{ color: 'rgba(242,243,245,0.72)' }}>
              JaVasNaucim
            </p>
            <h1 className="hero__title">
              <span>JA VÁS</span>
              <span>NAUČÍM</span>
            </h1>
            <p className="hero__lead">
              Spoľahlivá medzinárodná a vnútroštátna kamiónová doprava. Reálne
              skúsenosti z európskych ciest odovzdávame ďalej – tréningom,
              školením a podporou vodičov.
            </p>
            <div className="hero__actions">
              <a className="btn btn-primary" href="#kontakt">
                Objednať prepravu
              </a>
              <a className="btn btn-ghost" href="#vzdelavanie">
                Školenie
              </a>
            </div>
          </div>
        </section>

        <section className="intro" aria-label="Predstavenie dopravy">
          <div className="container intro__grid">
            <div>
              <span className="section-label">Doprava</span>
              <div className="intro__modes" aria-label="Typy súprav">
                <span>Mega</span>
                <span>Standard</span>
                <span>Prívesy</span>
              </div>
              <h2 className="section-title">
                Univerzálna nákladná cestná doprava
              </h2>
            </div>
            <p>
              Zabezpečujeme celovozové prepravy (FTL), dokládky a profesionálne
              ťahanie návesov aj prívesov pre špedície a výrobných partnerov v
              rámci SR a celej EÚ. K dispozícii máme moderný Mega ťahač MAN TGX
              18.520 Euro 6e s výškovo nastaviteľnou točňou a zadným ťažným
              zariadením – bez obmedzenia zapriahneme Mega aj Standard návesy
              či prívesy.
            </p>
          </div>
        </section>

        <section
          id="dopravne-sluzby"
          className="section services"
          aria-labelledby="sluzby-title"
        >
          <div className="container">
            <span className="section-label">Ponuka</span>
            <h2 id="sluzby-title" className="section-title">
              Dopravné služby
            </h2>
            <p className="section-lead">
              Flexibilné ťahanie súprav a spoľahlivá preprava zásielok v SR aj
              EÚ.
            </p>
            <div className="services__list">
              {services.map((service, index) => (
                <article className="service-row" key={service.title}>
                  <span className="service-row__index">
                    0{index + 1}
                  </span>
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
            <span className="section-label">Technika</span>
            <h2 id="vozovy-park-title" className="section-title">
              Vozový park
            </h2>
            <p className="section-lead">
              MAN TGX 18.520 Mega s výbavou pre európsku prax – od točne po
              telematiku.
            </p>
            <div className="fleet__layout">
              <div className="fleet__photos">
                <figure>
                  <Image
                    src="/images/trucks/man-side-wide.jpg"
                    alt="MAN TGX 18.520 – bočný pohľad na kabínu"
                    width={1800}
                    height={1200}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </figure>
                <figure>
                  <Image
                    src="/images/trucks/man-front.jpg"
                    alt="MAN TGX – pohľad spredu"
                    width={2250}
                    height={3000}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </figure>
              </div>
              <ul className="fleet__list">
                {fleet.map((item) => (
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
            <span className="section-label">Mentoring</span>
            <h2 id="vzdelavanie-title" className="section-title">
              Vzdelávanie a mentoring vodičov
            </h2>
            <p className="section-lead">
              Reálne know-how z európskej dopravy – od prvých kilometrov po
              profesionálnu prax.
            </p>
            <div className="pillars">
              {pillars.map((pillar, index) => (
                <article className="pillar" key={pillar.title}>
                  <span className="pillar__num">0{index + 1}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
            <div className="education__cta">
              <a className="btn btn-primary" href="#kontakt">
                Mám záujem o školenie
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
            <span className="section-label">Dokumenty</span>
            <h2 id="poriadok-title" className="section-title">
              Prepravný poriadok
            </h2>
            <div className="rules__box">
              <p>
                Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o.
                je dostupný na stiahnutie vo formáte PDF.
              </p>
              <a
                className="btn btn-ghost"
                href="/docs/prepravny-poriadok.pdf"
                download
              >
                Stiahnuť PDF
              </a>
              <span className="rules__note">
                Viac informácií na stránke{' '}
                <Link href="/prepravny-poriadok">/prepravny-poriadok</Link>.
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
            <span className="section-label">Spojenie</span>
            <h2 id="kontakt-title" className="section-title">
              Kontakt
            </h2>
            <p className="section-lead">
              Napíšte dopyt na prepravu alebo školenie – obe oblasti riešime
              rovnako radi.
            </p>
            <div className="contact__layout">
              <div>
                <dl className="contact__meta">
                  <div>
                    <dt>Firma</dt>
                    <dd>JA VÁS NAUČÍM s. r. o.</dd>
                  </div>
                  <div>
                    <dt>Konateľka</dt>
                    <dd>Simona Haňova</dd>
                  </div>
                  <div>
                    <dt>Telefón</dt>
                    <dd>
                      <a href="tel:+421948961793">+421 948 961 793</a>
                    </dd>
                  </div>
                  <div>
                    <dt>E-mail</dt>
                    <dd>
                      <a href="mailto:javasnaucim@gmail.com">
                        javasnaucim@gmail.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Sídlo</dt>
                    <dd>Sládkovičova 1965/7, 093 02 Hencovce</dd>
                  </div>
                  <div>
                    <dt>IČO</dt>
                    <dd>57904499</dd>
                  </div>
                  <div>
                    <dt>DIČ</dt>
                    <dd>2123402886</dd>
                  </div>
                  <div>
                    <dt>IČ DPH</dt>
                    <dd>SK2123402886</dd>
                  </div>
                </dl>
              </div>
              <ContactForm />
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
              <span>JaVasNaucim · doprava a vzdelávanie</span>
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
