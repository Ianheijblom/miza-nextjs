/**
 * Homepage-content (fase 3) — letterlijk uit index.html.
 * Wordt in fase 4 vervangen door CMS PageContent (zie CONTENT.md §8).
 */

export const homeContent = {
  hero: {
    eyebrow: "Aannemer in de Randstad, van Rotterdam tot Apeldoorn",
    title: ["Bouwen, verbouwen", "en onderhouden", "zonder verrassingen."],
    lead: "Renovatie, verbouw en onderhoud voor woning en vastgoed. Met de structuur en zekerheid van een professionele partner.",
    primaryCta: { label: "Plan een gesprek →", href: "/contact" },
    secondaryCta: { label: "Bekijk projecten", href: "/projecten" },
    meta: [
      {
        title: "Vaste contactpersoon",
        description: "Eén aanspreekpunt door je hele traject",
      },
      {
        title: "Heldere planning",
        description: "Geen verborgen kosten, geen losse eindjes",
      },
      {
        title: "12+ jaar ervaring",
        description: "Particulier en zakelijk vastgoed",
      },
    ],
  },

  introItems: [
    { label: "VCA-gecertificeerd" },
    { label: "BouwGarant aangesloten" },
    { label: "250+ projecten opgeleverd" },
    { label: "9,2 gemiddelde beoordeling" },
  ],

  marquee: {
    eyebrow: "Recent werk uit de Randstad",
    items: [
      {
        image:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
        label: "Aanbouw · Utrecht",
      },
      {
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
        label: "Transformatie · Rotterdam",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80",
        label: "Renovatie · jaren-30",
      },
      {
        image:
          "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=900&q=80",
        label: "MJOP · Den Haag",
      },
      {
        image:
          "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=900&q=80",
        label: "Dakopbouw · Amsterdam",
      },
      {
        image:
          "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
        label: "Keuken-renovatie",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
        label: "Aanbouw · glaspui",
      },
      {
        image:
          "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
        label: "Commercieel · retail",
      },
    ],
  },

  dualAudience: {
    eyebrow: "Voor wie wij werken",
    title: "Eén aannemer, voor woning en vastgoed.",
    description:
      "Of je thuis bent en aan een verbouwing begint, of als beheerder een complex onder je hoede hebt. Onze aanpak is hetzelfde: gestructureerd, helder, en uitgevoerd met vakmanschap.",
    particulier: {
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
      imageAlt: "Particuliere woning met verbouwing",
      title: "Een huis dat past bij hoe je leeft.",
      description:
        "Aanbouwen, dakopbouwen, dakkapellen, renovaties en kelderbouw. We begeleiden je traject van eerste idee tot oplevering, met een vaste contactpersoon en een planning waar je op kunt rekenen.",
      serviceTags: [
        "Aanbouw",
        "Dakopbouw",
        "Dakkapel",
        "Renovatie",
        "Nieuwbouw",
        "+2",
      ],
      ctaLabel: "Ontdek de mogelijkheden voor je woning →",
      ctaHref: "/particulier",
    },
    zakelijk: {
      image:
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85",
      imageAlt: "Zakelijk vastgoedproject",
      title: "Vastgoed dat blijft renderen.",
      description:
        "Voor VvE's, vastgoedbeheerders en beleggers. Transformaties, splitsingen, en planmatig onderhoud op basis van uw MJOP. Voorspelbaar uitgevoerd, met vaste contactpersonen en heldere rapportages.",
      serviceTags: [
        "Transformatie",
        "Splitsing",
        "MJOP",
        "Mutatieonderhoud",
        "+1",
      ],
      ctaLabel: "Bekijk onze aanpak voor vastgoed →",
      ctaHref: "/zakelijk",
    },
  },

  stats: [
    { value: 12, suffix: "+", label: "Jaar ervaring in renovatie en onderhoud" },
    { value: 250, suffix: "+", label: "Projecten succesvol opgeleverd" },
    { value: 9.2, decimals: 1, label: "Gemiddelde klantbeoordeling" },
    { value: "Randstad", label: "Werkgebied: Rotterdam tot Apeldoorn" },
  ],

  process: {
    eyebrow: "Werkwijze",
    title: ["Geen verrassingen,", "in vier stappen."],
    description:
      "Van eerste gesprek tot oplevering. Helder, gestructureerd, met dezelfde aanpak voor zowel particulier als zakelijk.",
    steps: [
      {
        number: "01",
        title: "Kennismaking",
        description:
          "We komen langs, kijken mee en luisteren. Eerlijk gesprek over wat haalbaar is binnen je situatie en budget.",
      },
      {
        number: "02",
        title: "Plan & offerte",
        description:
          "Concreet plan, transparante offerte, duidelijke planning. Je weet vooraf wat we doen en wat het kost.",
      },
      {
        number: "03",
        title: "Uitvoering",
        description:
          "Vaste contactpersoon. Wekelijkse update. Wij doen wat we hebben afgesproken, niets meer en niets minder.",
      },
      {
        number: "04",
        title: "Oplevering",
        description:
          "Inspectie samen, puntenlijst afwerken, en pas tevreden als jij dat ook bent. Met garantie op het werk.",
      },
    ],
  },

  smFeed: {
    handle: "@mizagroup_bouw · live feed",
    placeholderNote:
      "Placeholder — wordt automatisch gevuld zodra Instagram/Facebook-koppeling actief is.",
    posts: [
      {
        image:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        platform: "instagram" as const,
        caption: "Aanbouw Utrecht · vandaag",
        likes: 142,
        url: "#instagram",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
        platform: "instagram" as const,
        caption: "Renovatie · 2 dagen",
        likes: 98,
        url: "#instagram",
      },
      {
        image:
          "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=800&q=80",
        platform: "facebook" as const,
        caption: "Dakopbouw · 4 dagen",
        likes: 76,
        url: "#facebook",
      },
      {
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        platform: "instagram" as const,
        caption: "Transformatie Rotterdam · 1 week",
        likes: 215,
        url: "#instagram",
      },
    ],
  },

  cta: {
    eyebrow: "Contact",
    title: ["Bespreek je project", "met ons team."],
    description:
      "Of het nu een eerste idee is of een concreet plan, een goed gesprek geeft direct duidelijkheid over wat haalbaar is, wat het kost en hoe we het zouden aanpakken.",
  },
} as const;
