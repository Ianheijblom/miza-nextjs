/**
 * Diensten-content (fase 3) — uit particulier.html (showcase) en zakelijk.html (grid).
 * Wordt in fase 4 vervangen door CMS Service-documenten.
 */

export interface ShowcaseItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  stageTag: string;
  href?: string;
}

export interface ServiceCardData {
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

/** Particulier — interactieve fotowissel-showcase. */
export const particulierShowcase: ShowcaseItem[] = [
  {
    number: "01 · Meest gevraagd",
    title: "Aanbouw",
    description:
      "Een uitbouw die je woonkamer of keuken écht ruim maakt, met een vloeiende overgang naar de tuin en veel daglicht.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
    imageAlt: "Aanbouw met veel daglicht",
    stageTag: "Aanbouw · meest gevraagd",
    href: "/diensten/aanbouw",
  },
  {
    number: "02 · Verticale uitbreiding",
    title: "Dakopbouw",
    description:
      "Een hele verdieping erbij zonder te verhuizen. Geschikt voor extra slaapkamers, een werkkamer of een masterbedroom met badkamer.",
    image:
      "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=1600&q=85",
    imageAlt: "Dakopbouw met extra verdieping",
    stageTag: "Dakopbouw · extra verdieping",
    href: "/particulier",
  },
  {
    number: "03 · Slimme ingreep",
    title: "Dakkapel",
    description:
      "Meer ruimte en lichtinval op zolder. Op maat gemaakt voor het type woning, met aandacht voor isolatie en afwerking.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85",
    imageAlt: "Dakkapel op een zolderverdieping",
    stageTag: "Dakkapel · meer ruimte op zolder",
    href: "/particulier",
  },
  {
    number: "04 · Volledig traject",
    title: "Renovatie",
    description:
      "Van keuken en badkamer tot een complete herinrichting van je woning. Coördinatie van alle vakmensen onder één dak.",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=85",
    imageAlt: "Gerenoveerd interieur",
    stageTag: "Renovatie · volledig traject",
    href: "/particulier",
  },
  {
    number: "05 · Nieuw vanaf grond af",
    title: "Nieuwbouw",
    description:
      "Een woning bouwen die helemaal van jou is, van eerste schetsen en vergunningen tot oplevering en nazorg.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=85",
    imageAlt: "Nieuwbouwwoning",
    stageTag: "Nieuwbouw · vanaf grond af",
    href: "/particulier",
  },
  {
    number: "06 · Extra woonlaag",
    title: "Kelderbouw",
    description:
      "Een volwaardige ruimte onder je woning. Voor een speelkamer, kantoor, fitness of extra slaapkamer met badkamer.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=85",
    imageAlt: "Kelderruimte onder een woning",
    stageTag: "Kelderbouw · extra woonlaag",
    href: "/particulier",
  },
];

/** Zakelijk — statisch dienstengrid (6 cards). */
export const zakelijkServices: ServiceCardData[] = [
  {
    tag: "Herontwikkeling",
    title: "Transformatie",
    description:
      "Van kantoor naar wonen, van bedrijfspand naar mixed-use. We begeleiden het traject van haalbaarheid tot oplevering, inclusief vergunningen en bouwbesluit.",
    ctaLabel: "Bekijk transformatie →",
    href: "/diensten/transformatie",
  },
  {
    tag: "Bouwkundig",
    title: "Splitsing",
    description:
      "Bouwkundige splitsing van panden voor verkoop of verhuur. Met aandacht voor brandscheidingen, geluid, NEN-conformiteit en juridische voorbereiding.",
    ctaLabel: "Bekijk splitsing →",
    href: "/zakelijk",
  },
  {
    tag: "Werkomgevingen",
    title: "Commercieel & retail",
    description:
      "Verbouw en afwerking van kantoren, winkels en horeca. Gepland rond bedrijfsuren, met minimale verstoring van het gebruik.",
    ctaLabel: "Bekijk commercieel →",
    href: "/zakelijk",
  },
  {
    tag: "Planmatig",
    title: "Vastgoedonderhoud (MJOP)",
    description:
      "Planmatig onderhoud op basis van uw meerjarenonderhoudsplan. Voorspelbare uitvoering, vaste momenten, transparante kostenstaten.",
    ctaLabel: "Bekijk MJOP-aanpak →",
    href: "/zakelijk",
  },
  {
    tag: "Tussen huurders",
    title: "Mutatieonderhoud",
    description:
      "Snelle, gestandaardiseerde mutaties tussen huurders. Vaste leveringen, vaste prijzen, korte doorlooptijd zodat leegstand minimaal blijft.",
    ctaLabel: "Bekijk mutatieonderhoud →",
    href: "/zakelijk",
  },
  {
    tag: "Direct inzetbaar",
    title: "Calamiteiten",
    description:
      "Lekkages, brand- of waterschade, inbraak. Binnen werkbare termijn ter plaatse, gericht op herstel, beperking van vervolgschade en rapportage voor verzekeraar.",
    ctaLabel: "Bekijk calamiteitendienst →",
    href: "/zakelijk",
  },
];
