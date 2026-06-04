import type { City } from "@/types/cms";

/**
 * Stadspagina's (fase 3). Rotterdam volledig uit aannemer-rotterdam.html.
 * Den Haag, Utrecht, Amsterdam en Apeldoorn als stubs zodat links werken
 * (worden in fase 5 verder uitgewerkt met eigen wijken/stats).
 */

const rotterdam: City = {
  _id: "c-rotterdam",
  slug: "rotterdam",
  name: "Rotterdam",
  region: "Zuid-Holland",
  heroEyebrow: "Aannemer in Rotterdam",
  heroTitle: "Een aannemer in Rotterdam die afspraken nakomt.",
  heroLead:
    "Renovatie, verbouw, aanbouw en onderhoud voor particulieren en vastgoedbeheerders in Rotterdam en omgeving. Lokale kennis van Rotterdamse woningtypen, wijken en welstandsregels — uitgevoerd met de structuur en zekerheid van een professionele partner.",
  cityStats: [
    { value: "85+", label: "Projecten in Rotterdam en omgeving" },
    { value: "12+", label: "Jaar ervaring in de Rotterdamse markt" },
    { value: "9,2", label: "Gemiddelde klantbeoordeling" },
    { value: "< 1 dag", label: "Reactietijd op aanvragen" },
  ],
  trustItems: [
    { label: "Werkzaam in heel Rotterdam" },
    { label: "VCA-gecertificeerd" },
    { label: "BouwGarant aangesloten" },
    { label: "Vaste contactpersoon" },
  ],
  expertiseEyebrow: "Lokale kennis",
  expertiseTitle: "Rotterdam vraagt om een eigen aanpak.",
  expertiseDescription:
    "Rotterdam is bouwkundig een van de meest diverse steden van Nederland. Van vooroorlogse statige huizen op Zuid en in Kralingen tot de naoorlogse wijken in Hoogvliet en het nieuwere wonen op de Kop van Zuid. Elk type woning heeft zijn eigen technische uitdagingen en welstandskaders. We werken al twaalf jaar in deze stad en kennen de eigenaardigheden van elke periode.",
  housingTypes: [
    {
      era: "Vooroorlogs · 1900–1940",
      title: "Jaren-30 en oudere stadswoningen",
      description:
        "Veel woningen in Kralingen, Hillegersberg en het Oude Westen vragen om respect voor originele details: glas-in-lood, lambrisering, hoge plafonds. Wij combineren behoud van karakter met moderne isolatie, vergunningen en aansluitingen.",
    },
    {
      era: "Naoorlogs · 1945–1980",
      title: "Wederopbouw en flatwoningen",
      description:
        "Rijwoningen in Pendrecht, Lombardijen en Hoogvliet hebben vaak een vergelijkbare bouwstijl maar verschillende staat van onderhoud. Bij splitsing of transformatie is constructieve kennis cruciaal — wij brengen dat van begin af aan in beeld.",
    },
    {
      era: "Modern · 1980–heden",
      title: "Nieuwbouw en herbestemming",
      description:
        "Van loftachtige appartementen op de Kop van Zuid tot eengezinswoningen in Nesselande. Hier zit de uitdaging meestal in afwerking, indeling en de wens om de woning energetisch nóg een stap te brengen (label A).",
    },
    {
      era: "Commercieel vastgoed",
      title: "Transformatie en MJOP",
      description:
        "Voor vastgoedbeheerders en VvE's met portefeuilles in Rotterdam — van kantoortransformaties in het centrum tot planmatig onderhoud van complexen in Delfshaven en Noord. Voorspelbaar, gerapporteerd, en gepland in afstemming met huurders.",
    },
  ],
  neighborhoodsEyebrow: "Werkgebied",
  neighborhoodsTitle: "Actief in heel Rotterdam en omliggende gemeenten.",
  neighborhoodsDescription:
    "Onze projecten zijn verspreid over de stad. We werken in elke Rotterdamse wijk én in de directe regio. Hieronder een greep uit waar we de afgelopen jaren actief zijn geweest.",
  neighborhoods: {
    inCity: [
      { name: "Centrum & Cool", note: "Appartementen, retail, transformatie" },
      { name: "Kralingen & Crooswijk", note: "Jaren-30 villa's, monumenten" },
      { name: "Hillegersberg & Schiebroek", note: "Aanbouwen, dakopbouwen, renovaties" },
      { name: "Kop van Zuid & Feijenoord", note: "Loftwoningen, herbestemming" },
      { name: "Delfshaven & Noord", note: "VvE-onderhoud, splitsingen" },
      { name: "Charlois & Hoogvliet", note: "Naoorlogse rijwoningen, renovatie" },
      { name: "Prins Alexander & Nesselande", note: "Moderne nieuwbouw, uitbreiding" },
      { name: "IJsselmonde", note: "Aanbouw, dakkapellen" },
      { name: "Pernis & Heijplaat", note: "Onderhoud, calamiteiten" },
    ],
    nearby: [
      { name: "Capelle aan den IJssel", note: "Vastgoedonderhoud, renovaties" },
      { name: "Schiedam", note: "Transformatie, splitsing" },
      { name: "Vlaardingen & Maassluis", note: "Aanbouwen, renovatie" },
    ],
  },
  faqs: [
    {
      question: "Hoe lang duurt een omgevingsvergunning bij de gemeente Rotterdam?",
      answer:
        "De reguliere procedure is acht weken (eventueel zes weken verlenging). Voor bouwwerken in beschermd stadsgezicht — zoals Kralingen of het Oude Westen — kan welstand een extra week tot een maand vergen. We bereiden aanvragen vooraf grondig voor om uitloop te voorkomen.",
    },
    {
      question: "Werken jullie ook in beschermd stadsgezicht?",
      answer:
        "Ja, regelmatig. Onder andere in Kralingen, Hillegersberg en delen van het Oude Westen. We stemmen ontwerpen vooraf af met welstand en gebruiken materialen die passen binnen de richtlijnen voor karakteristieke bebouwing.",
    },
    {
      question: "Welke woningtypen komen we het vaakst tegen?",
      answer:
        "In Rotterdam zien we drie hoofdtypes: vooroorlogse stadswoningen (Kralingen, Oude Westen), naoorlogse rijwoningen (Pendrecht, Hoogvliet) en modernere appartementen (Kop van Zuid, Nesselande). Elk type heeft eigen aandachtspunten qua constructie, isolatie en vergunning.",
    },
    {
      question: "Kunnen jullie ook bij calamiteiten snel ter plaatse zijn?",
      answer:
        "Ja. Onze vaste ploeg woont en werkt in de regio Rotterdam, met responstijden van enkele uren voor spoedmeldingen — lekkage, stormschade, gevelreparatie. Voor VvE-klanten hebben we doorlopende afspraken voor 24/7 bereikbaarheid.",
    },
    {
      question: "Wat zijn realistische kosten voor een aanbouw in Rotterdam?",
      answer:
        "Een aanbouw van 20 tot 30 m² in Rotterdam komt doorgaans uit tussen € 55.000 en € 95.000, afhankelijk van afwerkingsniveau, glasvlakken en aansluitingen op bestaande installaties. In het eerste gesprek geven we een onderbouwde richtprijs op basis van jouw situatie.",
    },
  ],
  testimonial: {
    quote:
      "Wij hadden een kantoorpand in het centrum van Rotterdam dat we wilden ombouwen naar acht appartementen. Miza heeft het volledige traject van haalbaarheid tot oplevering aan de huurders gedragen. De afstemming met de gemeente verliep soepel omdat ze de Rotterdamse procedures kennen.",
    authorName: "Pieter Janssen",
    authorRole: "vastgoedbelegger · Rotterdam Centrum",
  },
  active: true,
  order: 1,
};

function makeStub(
  slug: string,
  name: string,
  region: string,
  order: number,
): City {
  return {
    _id: `c-${slug}`,
    slug,
    name,
    region,
    heroEyebrow: `Aannemer in ${name}`,
    heroTitle: `Een aannemer in ${name} die afspraken nakomt.`,
    heroLead: `Renovatie, verbouw, aanbouw en onderhoud voor particulieren en vastgoedbeheerders in ${name} en omgeving. Met lokale kennis en de structuur en zekerheid van een professionele partner.`,
    cityStats: [
      { value: "50+", label: `Projecten in ${name} en omgeving` },
      { value: "12+", label: "Jaar ervaring in de Randstad" },
      { value: "9,2", label: "Gemiddelde klantbeoordeling" },
      { value: "< 1 dag", label: "Reactietijd op aanvragen" },
    ],
    trustItems: [
      { label: `Werkzaam in heel ${name}` },
      { label: "VCA-gecertificeerd" },
      { label: "BouwGarant aangesloten" },
      { label: "Vaste contactpersoon" },
    ],
    expertiseEyebrow: "Lokale kennis",
    expertiseTitle: `${name} vraagt om een eigen aanpak.`,
    expertiseDescription: `Elke stad heeft eigen woningtypen, wijken en welstandsregels. We werken al jaren in ${name} en de bredere Randstad en kennen de aandachtspunten per periode en bouwstijl.`,
    housingTypes: [
      {
        era: "Vooroorlogs · 1900–1940",
        title: "Jaren-30 en oudere stadswoningen",
        description:
          "Karakteristieke woningen met originele details, gecombineerd met moderne isolatie, vergunningen en aansluitingen.",
      },
      {
        era: "Naoorlogs · 1945–1980",
        title: "Wederopbouw en flatwoningen",
        description:
          "Rijwoningen en flats met uiteenlopende staat van onderhoud. Bij splitsing of transformatie brengen we de constructie vroeg in beeld.",
      },
    ],
    neighborhoodsEyebrow: "Werkgebied",
    neighborhoodsTitle: `Actief in heel ${name} en omliggende gemeenten.`,
    neighborhoodsDescription: `Onze projecten zijn verspreid over ${name} en de directe regio.`,
    neighborhoods: {
      inCity: [
        { name: "Centrum", note: "Appartementen, retail, transformatie" },
        { name: "Stadsrand", note: "Aanbouwen, renovaties" },
        { name: "Naoorlogse wijken", note: "VvE-onderhoud, splitsingen" },
      ],
      nearby: [{ name: "Directe regio", note: "Renovatie en onderhoud" }],
    },
    faqs: [
      {
        question: `Hoe lang duurt een omgevingsvergunning in ${name}?`,
        answer:
          "De reguliere procedure is doorgaans acht weken, met mogelijke verlenging. In beschermd stadsgezicht kan welstand extra tijd vragen. We bereiden aanvragen grondig voor om uitloop te voorkomen.",
      },
      {
        question: "Werken jullie ook in beschermd stadsgezicht?",
        answer:
          "Ja. We stemmen ontwerpen vooraf af met welstand en gebruiken materialen die passen binnen de richtlijnen voor karakteristieke bebouwing.",
      },
    ],
    active: true,
    order,
  };
}

export const cities: City[] = [
  rotterdam,
  makeStub("den-haag", "Den Haag", "Zuid-Holland", 2),
  makeStub("utrecht", "Utrecht", "Utrecht", 3),
  makeStub("amsterdam", "Amsterdam", "Noord-Holland", 4),
  makeStub("apeldoorn", "Apeldoorn", "Gelderland", 5),
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}
