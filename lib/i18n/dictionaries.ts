import type { Locale } from './config'

export type Dictionary = {
  meta: {
    title: string
    description: string
    ogDescription: string
  }
  nav: {
    services: string
    fleet: string
    training: string
    rules: string
    contact: string
    openMenu: string
    closeMenu: string
    mainMenu: string
  }
  hero: {
    ariaLabel: string
    imageAlt: string
    lead: string
    ctaFreight: string
    ctaTraining: string
  }
  intro: {
    ariaLabel: string
    label: string
    modeTrailers: string
    title: string
    text: string
  }
  services: {
    label: string
    title: string
    lead: string
    items: Array<{ title: string; text: string }>
  }
  fleet: {
    label: string
    title: string
    lead: string
    photoSideAlt: string
    photoFrontAlt: string
    items: Array<{ label: string; value: string }>
  }
  education: {
    label: string
    title: string
    lead: string
    cta: string
    pillars: Array<{ title: string; text: string }>
  }
  rules: {
    label: string
    title: string
    text: string
    download: string
    moreInfo: string
    moreInfoLinkLabel: string
  }
  contact: {
    label: string
    title: string
    lead: string
    company: string
    director: string
    phone: string
    email: string
    address: string
    ico: string
    dic: string
    icDph: string
    directorName: string
  }
  form: {
    name: string
    email: string
    topic: string
    message: string
    placeholder: string
    submit: string
    noteBefore: string
    notePhone: string
    fallback: string
    topics: {
      freight: string
      training: string
      other: string
    }
    mailSubject: string
    mailName: string
    mailReply: string
    mailTopic: string
    noName: string
  }
  footer: {
    tagline: string
  }
  rulesPage: {
    title: string
    description: string
    back: string
    text: string
  }
}

const sk: Dictionary = {
  meta: {
    title: 'JA VÁS NAUČÍM | JaVasNaucim',
    description:
      'Medzinárodná a vnútroštátna kamiónová doprava. Praktické školenia a mentoring vodičov z európskych ciest.',
    ogDescription:
      'Spoľahlivá kamiónová doprava a praktické vzdelávanie vodičov.',
  },
  nav: {
    services: 'Dopravné služby',
    fleet: 'Vozový park',
    training: 'Vzdelávanie vodičov',
    rules: 'Prepravný poriadok',
    contact: 'Kontakt',
    openMenu: 'Otvoriť menu',
    closeMenu: 'Zavrieť menu',
    mainMenu: 'Hlavné menu',
  },
  hero: {
    ariaLabel: 'Úvod',
    imageAlt: 'Biely ťahač MAN TGX – pohľad spredu',
    lead:
      'Spoľahlivá medzinárodná a vnútroštátna kamiónová doprava. Reálne skúsenosti z európskych ciest odovzdávame ďalej – tréningom, školením a podporou vodičov.',
    ctaFreight: 'Objednať prepravu',
    ctaTraining: 'Školenie',
  },
  intro: {
    ariaLabel: 'Predstavenie dopravy',
    label: 'Doprava',
    modeTrailers: 'Prívesy',
    title: 'Univerzálna nákladná cestná doprava',
    text:
      'Zabezpečujeme celovozové prepravy (FTL), dokládky a profesionálne ťahanie návesov aj prívesov pre špedície a výrobných partnerov v rámci SR a celej EÚ. K dispozícii máme moderný Mega ťahač MAN TGX 18.520 Euro 6e s výškovo nastaviteľnou točňou a zadným ťažným zariadením – bez obmedzenia zapriahneme Mega aj Standard návesy.',
  },
  services: {
    label: 'Ponuka',
    title: 'Dopravné služby',
    lead:
      'Flexibilné ťahanie súprav a spoľahlivá preprava zásielok v SR aj EÚ.',
    items: [
      {
        title: 'Ťahanie návesov – Mega aj Standard',
        text: 'Vďaka nízkej svetlej výške podvozka (Mega / Low-deck) a výškovo nastaviteľnej točni sme plne flexibilní pre ťahanie veľkoobjemových Mega návesov (3 m) aj štandardných návesov.',
      },
      {
        title: 'Medzinárodná a vnútroštátna doprava',
        text: 'Spoľahlivá preprava paletového tovaru, zvitkov a priemyselných zásielok (FTL / dokládky) s online GPS sledovaním a presným dodržiavaním termínov.',
      },
    ],
  },
  fleet: {
    label: 'Technika',
    title: 'Vozový park',
    lead:
      'MAN TGX 18.520 Mega s výbavou pre európsku prax – od točne po telematiku.',
    photoSideAlt: 'MAN TGX 18.520 – bočný pohľad na kabínu',
    photoFrontAlt: 'MAN TGX – pohľad spredu',
    items: [
      {
        label: 'Ťahač',
        value:
          'MAN TGX 18.520 Mega (Low-deck), Euro 6e, 382 kW / 520 k, automatizovaná 14-stupňová prevodovka MAN TipMatic 14',
      },
      {
        label: 'Spájacie zariadenia',
        value:
          'Výškovo nastaviteľná točňa (kompatibilita pre Mega aj Standard návesy)',
      },
      {
        label: 'Telematika a GPS',
        value:
          'Nepretržitý online monitoring polohy a správa vozidla cez systém MAN RIO',
      },
      {
        label: 'Mýtny systém',
        value:
          'Európska palubná jednotka Eurowag EVA pre plynulé prejazdy v rámci EÚ',
      },
      {
        label: 'Poistenie',
        value:
          'PZP, havarijné poistenie a poistenie zodpovednosti cestného dopravcu (CMR)',
      },
    ],
  },
  education: {
    label: 'Mentoring',
    title: 'Vzdelávanie a mentoring vodičov',
    lead:
      'Reálne know-how z európskej dopravy – od prvých kilometrov po profesionálnu prax.',
    cta: 'Mám záujem o školenie',
    pillars: [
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
    ],
  },
  rules: {
    label: 'Dokumenty',
    title: 'Prepravný poriadok',
    text: 'Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o. je dostupný na stiahnutie vo formáte PDF.',
    download: 'Stiahnuť PDF',
    moreInfo: 'Viac informácií na stránke',
    moreInfoLinkLabel: '/prepravny-poriadok',
  },
  contact: {
    label: 'Spojenie',
    title: 'Kontakt',
    lead:
      'Napíšte dopyt na prepravu alebo školenie – obe oblasti riešime rovnako radi.',
    company: 'Firma',
    director: 'Konateľka',
    phone: 'Telefón',
    email: 'E-mail',
    address: 'Sídlo',
    ico: 'IČO',
    dic: 'DIČ',
    icDph: 'IČ DPH',
    directorName: 'Simona Haňová',
  },
  form: {
    name: 'Meno',
    email: 'E-mail',
    topic: 'Téma',
    message: 'Správa',
    placeholder: 'Stručne popíšte dopyt, termín alebo lokalitu…',
    submit: 'Odoslať dopyt',
    noteBefore: 'Formulár otvorí e-mail na',
    notePhone: 'Preferujete telefonát?',
    fallback: 'Ak sa e-mail neotvoril, napíšte na',
    topics: {
      freight: 'Objednať prepravu',
      training: 'Školenie / konzultácia',
      other: 'Iné',
    },
    mailSubject: 'dopyt',
    mailName: 'Meno',
    mailReply: 'E-mail na odpoveď',
    mailTopic: 'Téma',
    noName: 'bez mena',
  },
  footer: {
    tagline: 'JaVasNaucim · doprava a vzdelávanie',
  },
  rulesPage: {
    title: 'Prepravný poriadok | JA VÁS NAUČÍM',
    description:
      'Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o. – dokument na stiahnutie.',
    back: '← Späť na úvod',
    text: 'Oficiálny prepravný poriadok spoločnosti JA VÁS NAUČÍM s. r. o. je zverejnený vo formáte PDF.',
  },
}

const en: Dictionary = {
  meta: {
    title: 'JA VÁS NAUČÍM | JaVasNaucim',
    description:
      'International and domestic road freight. Practical driver training and mentoring based on real European transport experience.',
    ogDescription:
      'Reliable road freight and practical driver education.',
  },
  nav: {
    services: 'Transport services',
    fleet: 'Fleet',
    training: 'Driver training',
    rules: 'Terms of carriage',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainMenu: 'Main menu',
  },
  hero: {
    ariaLabel: 'Introduction',
    imageAlt: 'White MAN TGX tractor unit – front view',
    lead:
      'Reliable international and domestic road freight. We pass on real experience from European roads through training, courses and driver support.',
    ctaFreight: 'Request transport',
    ctaTraining: 'Training',
  },
  intro: {
    ariaLabel: 'Transport overview',
    label: 'Freight',
    modeTrailers: 'Trailers',
    title: 'Universal road freight transport',
    text:
      'We provide full-truck-load (FTL) shipments, groupage and professional tractor services for semi-trailers and trailers for forwarders and manufacturing partners across Slovakia and the EU. Our modern Mega tractor MAN TGX 18.520 Euro 6e features a height-adjustable fifth wheel and a rear coupling device – we couple Mega and Standard semi-trailers without restriction.',
  },
  services: {
    label: 'Offer',
    title: 'Transport services',
    lead:
      'Flexible tractor services and reliable shipment handling in Slovakia and across the EU.',
    items: [
      {
        title: 'Semi-trailer traction – Mega and Standard',
        text: 'Thanks to a low chassis clearance (Mega / Low-deck) and a height-adjustable fifth wheel, we are fully flexible for high-volume Mega semi-trailers (3 m) as well as standard semi-trailers.',
      },
      {
        title: 'International and domestic transport',
        text: 'Reliable carriage of palletised goods, coils and industrial consignments (FTL / groupage) with online GPS tracking and precise schedule adherence.',
      },
    ],
  },
  fleet: {
    label: 'Equipment',
    title: 'Fleet',
    lead:
      'MAN TGX 18.520 Mega equipped for European operations – from the fifth wheel to telematics.',
    photoSideAlt: 'MAN TGX 18.520 – side view of the cab',
    photoFrontAlt: 'MAN TGX – front view',
    items: [
      {
        label: 'Tractor unit',
        value:
          'MAN TGX 18.520 Mega (Low-deck), Euro 6e, 382 kW / 520 hp, automated 14-speed MAN TipMatic 14 gearbox',
      },
      {
        label: 'Coupling devices',
        value:
          'Height-adjustable fifth wheel (compatible with Mega and Standard semi-trailers)',
      },
      {
        label: 'Telematics and GPS',
        value:
          'Continuous online position monitoring and vehicle management via MAN RIO',
      },
      {
        label: 'Toll system',
        value:
          'European on-board unit Eurowag EVA for smooth transit across the EU',
      },
      {
        label: 'Insurance',
        value:
          'Compulsory liability, comprehensive cover and carrier’s liability insurance (CMR)',
      },
    ],
  },
  education: {
    label: 'Mentoring',
    title: 'Driver training and mentoring',
    lead:
      'Real know-how from European transport – from the first kilometres to professional practice.',
    cta: 'I am interested in training',
    pillars: [
      {
        title: 'Practical training and post-driving-school coaching',
        text: 'Advanced and refresher driving for car, van and truck drivers. We focus on defensive driving, fuel-efficient operation (eco-driving), crisis handling and safe reversing or manoeuvring in confined spaces.',
      },
      {
        title: 'Load securing, AETR and tachographs in practice',
        text: 'Specialist training and consultancy from real transport practice – correct load securing and distribution, compliance with social legislation (Regulation 561/2006 / AETR, driving and rest times) and efficient route planning.',
      },
      {
        title: 'On-the-road assistance and communication support',
        text: 'Consultative and communication assistance for drivers on the road in Slovakia and abroad – help with operational situations at loading and unloading points and parking areas across the EU.',
      },
      {
        title: 'Educational content from real traffic',
        text: 'Production of instructional and analytical video recordings focused on safety, accident prevention and road transport awareness.',
      },
    ],
  },
  rules: {
    label: 'Documents',
    title: 'Terms of carriage',
    text: 'The official terms of carriage of JA VÁS NAUČÍM s. r. o. are available for download as a PDF.',
    download: 'Download PDF',
    moreInfo: 'More information on the page',
    moreInfoLinkLabel: '/prepravny-poriadok',
  },
  contact: {
    label: 'Get in touch',
    title: 'Contact',
    lead:
      'Send an enquiry for transport or training – we treat both areas with equal priority.',
    company: 'Company',
    director: 'Managing director',
    phone: 'Phone',
    email: 'E-mail',
    address: 'Registered office',
    ico: 'Company ID',
    dic: 'Tax ID',
    icDph: 'VAT ID',
    directorName: 'Simona Haňová',
  },
  form: {
    name: 'Name',
    email: 'E-mail',
    topic: 'Topic',
    message: 'Message',
    placeholder: 'Briefly describe your enquiry, date or location…',
    submit: 'Send enquiry',
    noteBefore: 'The form opens an e-mail to',
    notePhone: 'Prefer a phone call?',
    fallback: 'If the e-mail did not open, write to',
    topics: {
      freight: 'Request transport',
      training: 'Training / consultation',
      other: 'Other',
    },
    mailSubject: 'enquiry',
    mailName: 'Name',
    mailReply: 'Reply e-mail',
    mailTopic: 'Topic',
    noName: 'no name',
  },
  footer: {
    tagline: 'JaVasNaucim · freight and training',
  },
  rulesPage: {
    title: 'Terms of carriage | JA VÁS NAUČÍM',
    description:
      'Official terms of carriage of JA VÁS NAUČÍM s. r. o. – document for download.',
    back: '← Back to home',
    text: 'The official terms of carriage of JA VÁS NAUČÍM s. r. o. are published as a PDF.',
  },
}

const de: Dictionary = {
  meta: {
    title: 'JA VÁS NAUČÍM | JaVasNaucim',
    description:
      'Internationaler und nationaler Straßengüterverkehr. Praktische Fahrerschulungen und Mentoring auf Basis realer europäischer Transportpraxis.',
    ogDescription:
      'Zuverlässiger Güterverkehr und praxisnahe Fahrerausbildung.',
  },
  nav: {
    services: 'Transportdienste',
    fleet: 'Fuhrpark',
    training: 'Fahrerschulung',
    rules: 'Beförderungsbedingungen',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    mainMenu: 'Hauptmenü',
  },
  hero: {
    ariaLabel: 'Einführung',
    imageAlt: 'Weiße MAN-TGX-Zugmaschine – Frontansicht',
    lead:
      'Zuverlässiger internationaler und nationaler Straßengüterverkehr. Reale Erfahrungen von europäischen Straßen geben wir durch Training, Schulungen und Fahrerunterstützung weiter.',
    ctaFreight: 'Transport anfragen',
    ctaTraining: 'Schulung',
  },
  intro: {
    ariaLabel: 'Transportüberblick',
    label: 'Transport',
    modeTrailers: 'Anhänger',
    title: 'Universeller Straßengüterverkehr',
    text:
      'Wir übernehmen Komplettladungen (FTL), Teilladungen sowie professionelles Ziehen von Sattelaufliegern und Anhängern für Speditionen und Industriepartner in der Slowakei und in der gesamten EU. Zur Verfügung steht eine moderne Mega-Zugmaschine MAN TGX 18.520 Euro 6e mit höhenverstellbarer Sattelplatte und hinterer Anhängevorrichtung – Mega- und Standard-Sattelauflieger kuppeln wir ohne Einschränkung.',
  },
  services: {
    label: 'Angebot',
    title: 'Transportdienste',
    lead:
      'Flexibles Ziehen von Zügen und zuverlässige Sendungsbeförderung in der Slowakei und in der EU.',
    items: [
      {
        title: 'Sattelaufliegerzug – Mega und Standard',
        text: 'Dank niedriger Bodenfreiheit (Mega / Low-deck) und höhenverstellbarer Sattelplatte sind wir voll flexibel für großvolumige Mega-Sattelauflieger (3 m) sowie Standard-Sattelauflieger.',
      },
      {
        title: 'Internationaler und nationaler Transport',
        text: 'Zuverlässige Beförderung von Palettenware, Coils und Industriesendungen (FTL / Teilladung) mit Online-GPS-Tracking und präziser Termintreue.',
      },
    ],
  },
  fleet: {
    label: 'Technik',
    title: 'Fuhrpark',
    lead:
      'MAN TGX 18.520 Mega mit Ausstattung für den europäischen Einsatz – von der Sattelplatte bis zur Telematik.',
    photoSideAlt: 'MAN TGX 18.520 – Seitenansicht der Kabine',
    photoFrontAlt: 'MAN TGX – Frontansicht',
    items: [
      {
        label: 'Zugmaschine',
        value:
          'MAN TGX 18.520 Mega (Low-deck), Euro 6e, 382 kW / 520 PS, automatisiertes 14-Gang-Getriebe MAN TipMatic 14',
      },
      {
        label: 'Kupplungseinrichtungen',
        value:
          'Höhenverstellbare Sattelplatte (Kompatibilität für Mega- und Standard-Sattelauflieger)',
      },
      {
        label: 'Telematik und GPS',
        value:
          'Kontinuierliche Online-Positionsüberwachung und Fahrzeugverwaltung über MAN RIO',
      },
      {
        label: 'Mautsystem',
        value:
          'Europäische On-Board-Unit Eurowag EVA für reibungslose Fahrten in der EU',
      },
      {
        label: 'Versicherung',
        value:
          'Kfz-Haftpflicht, Kasko und Haftung des Straßenfrachtführers (CMR)',
      },
    ],
  },
  education: {
    label: 'Mentoring',
    title: 'Fahrerschulung und Mentoring',
    lead:
      'Reales Know-how aus dem europäischen Transport – von den ersten Kilometern bis zur professionellen Praxis.',
    cta: 'Ich interessiere mich für eine Schulung',
    pillars: [
      {
        title: 'Praktisches Training und Nachschulung',
        text: 'Vertiefungs- und Konditionsfahrten für Pkw-, Transporter- und Lkw-Fahrer. Schwerpunkt sind defensives Fahren, sparsame Betriebsweise (Eco-Driving), Bewältigung von Krisensituationen sowie sicheres Rückwärtsfahren und Rangieren auf engem Raum.',
      },
      {
        title: 'Ladungssicherung, AETR und Tachographen in der Praxis',
        text: 'Fachschulungen und Beratung aus der realen Transportpraxis – korrekte Ladungssicherung und -verteilung, Einhaltung der Sozialvorschriften (Verordnung 561/2006 / AETR, Lenk- und Ruhezeiten) sowie effiziente Tourenplanung.',
      },
      {
        title: 'Assistenz und Kommunikationsunterstützung unterwegs',
        text: 'Beratende und kommunikative Unterstützung für Fahrer auf den Straßen in der Slowakei und im Ausland – Hilfe bei betrieblichen Situationen an Be- und Entladestellen sowie Parkplätzen in der EU.',
      },
      {
        title: 'Bildungsinhalte aus dem realen Verkehr',
        text: 'Erstellung von instruktiven und analytischen Videoaufzeichnungen mit Fokus auf Sicherheit, Unfallprävention und Aufklärung im Straßenverkehr.',
      },
    ],
  },
  rules: {
    label: 'Dokumente',
    title: 'Beförderungsbedingungen',
    text: 'Die offiziellen Beförderungsbedingungen der JA VÁS NAUČÍM s. r. o. stehen als PDF zum Download bereit.',
    download: 'PDF herunterladen',
    moreInfo: 'Weitere Informationen auf der Seite',
    moreInfoLinkLabel: '/prepravny-poriadok',
  },
  contact: {
    label: 'Kontaktaufnahme',
    title: 'Kontakt',
    lead:
      'Senden Sie eine Anfrage zu Transport oder Schulung – beide Bereiche behandeln wir mit gleichem Stellenwert.',
    company: 'Unternehmen',
    director: 'Geschäftsführerin',
    phone: 'Telefon',
    email: 'E-Mail',
    address: 'Sitz',
    ico: 'IČO',
    dic: 'DIČ',
    icDph: 'USt-IdNr.',
    directorName: 'Simona Haňová',
  },
  form: {
    name: 'Name',
    email: 'E-Mail',
    topic: 'Thema',
    message: 'Nachricht',
    placeholder: 'Beschreiben Sie kurz Anfrage, Termin oder Ort…',
    submit: 'Anfrage senden',
    noteBefore: 'Das Formular öffnet eine E-Mail an',
    notePhone: 'Lieber telefonisch?',
    fallback: 'Falls die E-Mail nicht geöffnet wurde, schreiben Sie an',
    topics: {
      freight: 'Transport anfragen',
      training: 'Schulung / Beratung',
      other: 'Sonstiges',
    },
    mailSubject: 'Anfrage',
    mailName: 'Name',
    mailReply: 'Antwort-E-Mail',
    mailTopic: 'Thema',
    noName: 'ohne Namen',
  },
  footer: {
    tagline: 'JaVasNaucim · Transport und Schulung',
  },
  rulesPage: {
    title: 'Beförderungsbedingungen | JA VÁS NAUČÍM',
    description:
      'Offizielle Beförderungsbedingungen der JA VÁS NAUČÍM s. r. o. – Dokument zum Download.',
    back: '← Zurück zur Startseite',
    text: 'Die offiziellen Beförderungsbedingungen der JA VÁS NAUČÍM s. r. o. sind als PDF veröffentlicht.',
  },
}

const dictionaries: Record<Locale, Dictionary> = { sk, en, de }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
