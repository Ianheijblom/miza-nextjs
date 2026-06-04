import type { Project } from "@/types/cms";

/**
 * Mock-projecten (fase 3). Beelden zijn tijdelijke Unsplash-URLs uit de bron.
 * Wordt in fase 4/5 vervangen door CMS-content.
 */
export const projects: Project[] = [
  {
    _id: "p1",
    slug: "aanbouw-utrecht-oost",
    title: "Aanbouw met glaspui in Utrecht Oost",
    audience: "particulier",
    type: "Aanbouw",
    city: "Utrecht",
    neighborhood: "Tuinwijk",
    year: 2025,
    duration: "5 maanden totaal",
    buildTime: "12 weken op locatie",
    heroImage: {
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=85",
      alt: "Moderne aanbouw met glaspui aan een jaren-30 woning",
    },
    excerpt:
      "Een ruime aanbouw met volledige glaspui die de woonkeuken verbindt met de tuin.",
    description:
      "Voor een gezin in Utrecht Oost realiseerden we een aanbouw die de keuken verdubbelt en met een glaspui naadloos overgaat in de tuin.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Meer licht en ruimte zonder te verhuizen",
        paragraphs: [
          "De bestaande keuken was donker en te klein voor het gezin. De wens: een lichte leefkeuken met directe verbinding naar de tuin, binnen de bestaande architectuur van de jaren-30 wijk.",
        ],
      },
      {
        number: "02 · Aanpak",
        title: "Constructie, vergunning en uitvoering in één traject",
        paragraphs: [
          "We verzorgden de constructieberekening, de vergunningsaanvraag en de volledige uitvoering. Eén vaste contactpersoon, een wekelijkse update en een planning waar het gezin op kon rekenen.",
        ],
      },
      {
        number: "03 · Resultaat",
        title: "Een leefkeuken die het hele jaar wordt gebruikt",
        paragraphs: [
          "De aanbouw is uitgevoerd met een stalen glaspui, vloerverwarming en een strak afgewerkt plafond met inbouwspots. Opgeleverd binnen de afgesproken planning.",
        ],
      },
    ],
    beforeAfter: {
      beforeImage: {
        src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85",
        alt: "Oude situatie van de keuken voor de verbouwing",
      },
      afterImage: {
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=85",
        alt: "Nieuwe leefkeuken met glaspui na de aanbouw",
      },
      caption: "Voor en na — dezelfde ruimte, volledig getransformeerd.",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
        alt: "Interieur van de nieuwe aanbouw",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=85",
        alt: "Detail van de stalen glaspui",
      },
    ],
    facts: [
      { label: "Locatie", value: "Utrecht, Tuinwijk" },
      { label: "Type", value: "Aanbouw met glaspui" },
      { label: "Doorlooptijd", value: "5 maanden totaal" },
      { label: "Op locatie", value: "12 weken" },
    ],
    relatedServiceSlug: "aanbouw",
    testimonial: {
      quote:
        "De aanbouw is precies geworden wat we voor ogen hadden. Vakwerk, op tijd opgeleverd.",
      authorName: "Sanne & Joris",
    },
    filterCategory: "particulier",
    filterType: "aanbouw",
  },
  {
    _id: "p2",
    slug: "transformatie-kantoor-rotterdam",
    title: "Kantoor naar 8 appartementen in Rotterdam",
    audience: "zakelijk",
    type: "Transformatie",
    city: "Rotterdam",
    year: 2025,
    duration: "9 maanden totaal",
    buildTime: "28 weken op locatie",
    heroImage: {
      src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=2000&q=85",
      alt: "Getransformeerd kantoorpand met nieuwe appartementen in Rotterdam",
    },
    excerpt:
      "Een leegstaand kantoorpand getransformeerd naar acht verhuurklare appartementen.",
    description:
      "Voor een vastgoedbelegger transformeerden we een verouderd kantoorpand naar acht moderne huurappartementen, inclusief constructie en installaties.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Van leegstand naar rendement",
        paragraphs: [
          "Het kantoorpand stond al langere tijd leeg. De belegger wilde het ombouwen naar appartementen die direct verhuurklaar zouden zijn.",
        ],
      },
      {
        number: "02 · Aanpak",
        title: "Volledige regie van constructie tot oplevering",
        paragraphs: [
          "Wij droegen het hele traject: constructieve aanpassingen, nieuwe installaties, brandveiligheid en afwerking. Met heldere rapportages per fase.",
        ],
      },
      {
        number: "03 · Resultaat",
        title: "Acht appartementen, op tijd verhuurd",
        paragraphs: [
          "De appartementen werden binnen planning opgeleverd en waren binnen twee maanden volledig verhuurd.",
        ],
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85",
        alt: "Gevel van het getransformeerde pand",
      },
    ],
    facts: [
      { label: "Locatie", value: "Rotterdam" },
      { label: "Type", value: "Transformatie kantoor → wonen" },
      { label: "Aantal", value: "8 appartementen" },
      { label: "Doorlooptijd", value: "9 maanden" },
    ],
    relatedServiceSlug: "transformatie",
    filterCategory: "zakelijk",
    filterType: "transformatie",
  },
  {
    _id: "p3",
    slug: "renovatie-jaren-30-woning",
    title: "Volledige renovatie jaren-30 woning",
    audience: "particulier",
    type: "Renovatie",
    city: "Den Haag",
    year: 2024,
    duration: "6 maanden totaal",
    heroImage: {
      src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=2000&q=85",
      alt: "Gerenoveerde jaren-30 woning",
    },
    excerpt:
      "Een karakteristieke jaren-30 woning volledig gerenoveerd met behoud van details.",
    description:
      "Volledige renovatie van een jaren-30 woning: nieuwe indeling, isolatie en installaties, met behoud van de originele details.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Comfort van nu, karakter van toen",
        paragraphs: [
          "De eigenaren wilden een energiezuinige, comfortabele woning, zonder de karakteristieke jaren-30 details te verliezen.",
        ],
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85",
        alt: "Gerenoveerd interieur",
      },
    ],
    facts: [
      { label: "Locatie", value: "Den Haag" },
      { label: "Type", value: "Volledige renovatie" },
      { label: "Doorlooptijd", value: "6 maanden" },
    ],
    filterCategory: "particulier",
    filterType: "renovatie",
  },
  {
    _id: "p4",
    slug: "mjop-vve-den-haag",
    title: "Planmatig onderhoud VvE in Den Haag",
    audience: "zakelijk",
    type: "MJOP",
    city: "Den Haag",
    year: 2024,
    duration: "Doorlopend contract",
    heroImage: {
      src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=2000&q=85",
      alt: "Onderhoud aan een appartementencomplex",
    },
    excerpt:
      "Planmatig onderhoud op basis van het MJOP voor een VvE met meerdere complexen.",
    description:
      "Voor een VvE voeren we planmatig onderhoud uit op basis van het meerjarenonderhoudsplan, met voorspelbare planning en rapportage.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Voorspelbaar onderhoud zonder verrassingen",
        paragraphs: [
          "De VvE wilde af van ad-hoc reparaties en zocht een partner die het onderhoud planmatig en transparant zou uitvoeren.",
        ],
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=1200&q=85",
        alt: "Gevelonderhoud aan een complex",
      },
    ],
    facts: [
      { label: "Locatie", value: "Den Haag" },
      { label: "Type", value: "MJOP / planmatig onderhoud" },
      { label: "Looptijd", value: "Doorlopend" },
    ],
    filterCategory: "zakelijk",
    filterType: "mjop",
  },
  {
    _id: "p5",
    slug: "dakopbouw-amsterdam-west",
    title: "Extra verdieping in Amsterdam West",
    audience: "particulier",
    type: "Dakopbouw",
    city: "Amsterdam",
    neighborhood: "West",
    year: 2024,
    duration: "4 maanden totaal",
    heroImage: {
      src: "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=2000&q=85",
      alt: "Dakopbouw op een woning in Amsterdam West",
    },
    excerpt:
      "Een volledige extra verdieping gerealiseerd terwijl de bewoners bleven wonen.",
    description:
      "Een dakopbouw met extra slaapkamer en badkamer, uitgevoerd terwijl het gezin gewoon in de woning bleef wonen.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Meer ruimte op dezelfde plek",
        paragraphs: [
          "Het groeiende gezin had een extra slaapkamer en badkamer nodig, maar wilde niet verhuizen uit de geliefde buurt.",
        ],
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85",
        alt: "Nieuwe verdieping van binnen",
      },
    ],
    facts: [
      { label: "Locatie", value: "Amsterdam West" },
      { label: "Type", value: "Dakopbouw" },
      { label: "Doorlooptijd", value: "4 maanden" },
    ],
    filterCategory: "particulier",
    filterType: "dakopbouw",
  },
  {
    _id: "p6",
    slug: "commercieel-retail-amsterdam",
    title: "Commerciële retailruimte in Amsterdam",
    audience: "zakelijk",
    type: "Commercieel",
    city: "Amsterdam",
    year: 2025,
    duration: "3 maanden totaal",
    heroImage: {
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000&q=85",
      alt: "Verbouwde commerciële retailruimte",
    },
    excerpt:
      "Een retailruimte casco opgeleverd en ingericht voor een nieuwe huurder.",
    description:
      "Een commerciële ruimte verbouwd en verhuurklaar opgeleverd, inclusief pui, installaties en afwerking.",
    blocks: [
      {
        number: "01 · Opdracht",
        title: "Snel verhuurklaar",
        paragraphs: [
          "De eigenaar wilde de ruimte snel en strak verhuurklaar hebben voor een nieuwe retailhuurder.",
        ],
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85",
        alt: "Interieur van de retailruimte",
      },
    ],
    facts: [
      { label: "Locatie", value: "Amsterdam" },
      { label: "Type", value: "Commercieel & retail" },
      { label: "Doorlooptijd", value: "3 maanden" },
    ],
    filterCategory: "zakelijk",
    filterType: "commercieel",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
