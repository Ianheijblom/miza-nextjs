import type { KbArticle } from "@/types/cms";

/** Kennisbank-artikelen (fase 3). 3 teasers uit index.html + 2 extra. */
export const kbArticles: KbArticle[] = [
  {
    _id: "kb1",
    slug: "wat-kost-een-aanbouw-in-2026",
    title: "Wat kost een aanbouw in 2026?",
    excerpt:
      "Realistische cijfers per type aanbouw, met uitleg van wat de prijs bepaalt en waar je op moet letten in offertes.",
    audience: "particulier",
    category: "Kosten",
    readTime: "6 min",
    publishedAt: "2026-01-15",
    author: { name: "Team Miza", role: "Aannemer" },
    coverImage: {
      src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=85",
      alt: "Aanbouw in aanbouw met steigers",
    },
    body: "Een aanbouw is een van de meest gevraagde verbouwingen. De prijs hangt af van oppervlakte, afwerkingsniveau, constructie en installaties. In dit artikel lopen we de belangrijkste kostenposten door en geven we realistische richtprijzen voor 2026.",
    related: ["vergunning-of-vergunningvrij", "mjop-opstellen-waar-let-je-op"],
  },
  {
    _id: "kb2",
    slug: "mjop-opstellen-waar-let-je-op",
    title: "MJOP opstellen: waar moet je op letten?",
    excerpt:
      "Planmatig onderhoud begint met een goed MJOP. We lopen door de belangrijkste keuzes en valkuilen heen.",
    audience: "zakelijk",
    category: "Proces",
    readTime: "8 min",
    publishedAt: "2026-01-10",
    author: { name: "Team Miza", role: "Aannemer" },
    coverImage: {
      src: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=85",
      alt: "Bouwtekeningen en planning op tafel",
    },
    body: "Een meerjarenonderhoudsplan (MJOP) geeft een VvE of vastgoedbeheerder grip op onderhoud en kosten. We bespreken hoe je een MJOP opstelt, hoe vaak je het actualiseert en welke valkuilen je moet vermijden.",
    related: ["wat-kost-een-aanbouw-in-2026"],
  },
  {
    _id: "kb3",
    slug: "vergunning-of-vergunningvrij",
    title: "Vergunning of vergunningvrij?",
    excerpt:
      "Een praktische gids voor welke verbouwingen wel en geen omgevingsvergunning vereisen.",
    audience: "particulier",
    category: "Vergunning",
    readTime: "5 min",
    publishedAt: "2026-01-05",
    author: { name: "Team Miza", role: "Aannemer" },
    coverImage: {
      src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85",
      alt: "Verbouwing in uitvoering",
    },
    body: "Niet elke verbouwing vereist een omgevingsvergunning. In deze gids leggen we uit wanneer je vergunningvrij mag bouwen en wanneer je een vergunning nodig hebt.",
    related: ["wat-kost-een-aanbouw-in-2026"],
  },
  {
    _id: "kb4",
    slug: "transformatie-kantoor-naar-wonen",
    title: "Kantoor transformeren naar woningen: de stappen",
    excerpt:
      "Van haalbaarheidsstudie tot oplevering: hoe een transformatietraject eruitziet voor beleggers.",
    audience: "zakelijk",
    category: "Proces",
    readTime: "7 min",
    publishedAt: "2025-12-20",
    author: { name: "Team Miza", role: "Aannemer" },
    coverImage: {
      src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85",
      alt: "Transformatie van een kantoorpand",
    },
    body: "Een kantoorpand transformeren naar woningen is een kansrijke maar complexe opgave. We beschrijven de stappen, van haalbaarheid en vergunning tot constructie en oplevering.",
  },
  {
    _id: "kb5",
    slug: "energiezuinig-renoveren",
    title: "Energiezuinig renoveren: waar begin je?",
    excerpt:
      "Isolatie, installaties en subsidies — een overzicht van de slimste eerste stappen.",
    audience: "particulier",
    category: "Kosten",
    readTime: "6 min",
    publishedAt: "2025-12-12",
    author: { name: "Team Miza", role: "Aannemer" },
    coverImage: {
      src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=85",
      alt: "Isolatiewerkzaamheden tijdens renovatie",
    },
    body: "Energiezuinig renoveren bespaart op de lange termijn en verhoogt het wooncomfort. We zetten de slimste eerste stappen op een rij, inclusief subsidiemogelijkheden.",
  },
];

export function getArticleBySlug(slug: string): KbArticle | undefined {
  return kbArticles.find((a) => a.slug === slug);
}
