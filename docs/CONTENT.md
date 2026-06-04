# Content model

Dit document beschrijft de **data shapes** voor alle content. CMS-agnostisch: deze shapes zijn de bron-van-waarheid, ongeacht of we Sanity, Payload of iets anders kiezen.

Alle TypeScript-types horen in `src/types/cms.ts`.

---

## 1. `Settings` (singleton)

Eén instance, globaal beschikbaar in de layout.

```ts
interface Settings {
  // Contact
  phone: string              // "010 123 4567" (display)
  phoneRaw: string           // "0101234567" (tel:-link)
  email: string              // "info@mizagroup.nl"
  whatsapp: string           // "31101234567" (E.164 zonder +)
  whatsappLabel: string      // "Stuur ons een WhatsApp-bericht"

  // Address
  visitAddress?: {
    street: string
    postalCode: string
    city: string
  }
  workArea: string           // "Randstad: Rotterdam tot Apeldoorn"

  // Socials
  socials: {
    instagram?: string
    facebook?: string
    linkedin?: string
    tiktok?: string
  }

  // Legal
  kvk: string                // "12345678"
  vatNumber?: string

  // Trust badges (voor trustbar)
  trustItems: Array<{ label: string }>  // 4 items default

  // SEO defaults
  seo: {
    defaultTitle: string
    titleTemplate: string    // bv. "%s | Miza Group"
    defaultDescription: string
    defaultOgImage: string   // path naar fallback OG-image
    siteUrl: string          // "https://mizagroup.nl"
  }
}
```

---

## 2. `Project`

```ts
interface Project {
  _id: string
  slug: string                 // "aanbouw-utrecht-oost"
  title: string                // "Aanbouw met glaspui in Utrecht Oost"
  audience: 'particulier' | 'zakelijk'
  type: string                 // "Aanbouw", "Transformatie", etc.
  city: string                 // "Utrecht"
  neighborhood?: string        // "Tuinwijk"
  year: number                 // 2025
  duration: string             // "5 maanden totaal"
  buildTime?: string           // "12 weken op locatie"

  // Hero
  heroImage: ImageRef
  excerpt: string              // 1-zin samenvatting voor cards
  description: string          // langere intro

  // Content blocks (per opdracht/aanpak/resultaat)
  blocks: Array<{
    number: string             // "01 · Opdracht"
    title: string
    paragraphs: string[]       // rich-text indien CMS rich-text ondersteunt
  }>

  // Voor/na
  beforeAfter?: {
    beforeImage: ImageRef
    afterImage: ImageRef
    caption?: string
  }

  // Gallery
  gallery: Array<ImageRef>     // verschillende formaten/aspect-ratios

  // Project facts (sidebar)
  facts: Array<{
    label: string              // "Locatie"
    value: string              // "Utrecht, Tuinwijk"
  }>

  // CTA naar dienst
  relatedServiceSlug?: string  // "aanbouw" → /diensten/aanbouw

  // Optionele opdrachtgever-quote
  testimonial?: {
    quote: string
    authorName: string
  }

  // Voor filtering op overzichtspagina
  filterCategory: 'particulier' | 'zakelijk'
  filterType: string           // "aanbouw", "renovatie", "transformatie", "mjop"
}

interface ImageRef {
  src: string                  // CDN URL of pad
  alt: string
  width?: number
  height?: number
}
```

**Migration note:** Uit `project-detail.html` zien we 1 voorbeeld. Reproduceer 5-8 projecten met verschillende `audience`/`type` voor goede demo-content.

---

## 3. `Service`

```ts
interface Service {
  _id: string
  slug: string                 // "aanbouw"
  audience: 'particulier' | 'zakelijk'
  order: number                // voor sortering in lijsten

  // Card-data
  title: string                // "Aanbouw"
  tag: string                  // "Meest gevraagd"
  cardDescription: string      // korte versie
  cardImage?: ImageRef         // voor showcase

  // Detail-pagina data (alleen voor uitgewerkte diensten)
  hero?: {
    eyebrow: string
    title: string
    lead: string
    image: ImageRef
  }
  detailBlocks?: Array<{
    title: string
    paragraphs: string[]
    image?: ImageRef
  }>
  faqs?: Array<{ question: string; answer: string }>
  relatedProjectSlugs?: string[]
}
```

**Migration note:** Niet alle diensten hebben een eigen detailpagina. `aanbouw` en `transformatie` wel, de rest verwijst momenteel naar `particulier.html` / `zakelijk.html`. Toekomst: alle diensten een eigen pagina.

---

## 4. `Testimonial`

```ts
interface Testimonial {
  _id: string
  quote: string
  authorName: string           // "Familie van der Berg"
  authorRole: string           // "Renovatie woning · Utrecht"
  authorAvatar: ImageRef
  audience: 'particulier' | 'zakelijk'
  relatedProjectSlug?: string
  featured: boolean            // toon in homepage carousel
  order?: number
}
```

**Migration note:** 5 voorbeelden in `index.html` homepage carousel. Daarnaast quotes onderaan project-detail-pagina's en pullquotes verspreid.

---

## 5. `KbArticle` (Kennisbank)

```ts
interface KbArticle {
  _id: string
  slug: string                 // "wat-kost-een-aanbouw-in-2026"
  title: string
  excerpt: string              // toon in card
  audience: 'particulier' | 'zakelijk'
  category: string             // "Kosten", "Vergunning", "Proces"
  readTime: string             // "6 min"
  publishedAt: string          // ISO 8601
  author?: {
    name: string
    role: string
    avatar?: ImageRef
  }
  coverImage: ImageRef
  body: PortableText | string  // rich text (Sanity) of MDX-content
  related?: string[]           // slugs van gerelateerde artikelen
}
```

**Migration note:** 3 artikelen zichtbaar als teasers op homepage + `kennisbank.html`. Volledige bodies alleen in `kennisbank-artikel.html` (1 voorbeeld). Genereer 5-8 voor demo.

---

## 6. `City` (stadspagina's voor SEO)

```ts
interface City {
  _id: string
  slug: string                 // "rotterdam"
  name: string                 // "Rotterdam"
  region: string               // "Zuid-Holland"

  // Hero
  heroEyebrow: string          // "Aannemer in Rotterdam"
  heroTitle: string            // "Een aannemer in Rotterdam die afspraken nakomt."
  heroLead: string

  // Stats
  cityStats: Array<{
    value: string              // "85+"
    label: string
  }>

  // Trust strip (overrides Settings.trustItems voor lokale variant)
  trustItems?: Array<{ label: string }>

  // Lokale expertise
  expertiseEyebrow: string
  expertiseTitle: string
  expertiseDescription: string

  housingTypes: Array<{
    era: string                // "Vooroorlogs · 1900–1940"
    title: string              // "Jaren-30 en oudere stadswoningen"
    description: string
  }>

  // Wijken
  neighborhoodsEyebrow: string
  neighborhoodsTitle: string
  neighborhoodsDescription: string
  neighborhoods: {
    inCity: Array<NeighborhoodGroup>
    nearby: Array<NeighborhoodGroup>
  }

  // Lokale FAQs
  faqs: Array<{ question: string; answer: string }>

  // Lokale testimonial
  testimonial?: {
    quote: string
    authorName: string
    authorRole: string
  }

  // CMS-only: tonen in "andere steden" lijst?
  active: boolean
  order: number
}

interface NeighborhoodGroup {
  name: string                 // "Centrum & Cool"
  note: string                 // "Appartementen, retail, transformatie"
}
```

**Migration note:** Reproduceer Rotterdam exact uit `aannemer-rotterdam.html`. Maak ook stub-pagina's voor Den Haag, Utrecht, Amsterdam, Apeldoorn — zodat de "andere steden" sectie werkende links heeft.

---

## 7. `Faq` (herbruikbaar)

```ts
interface Faq {
  _id: string
  question: string
  answer: string               // rich text mag, anders plain
  category: string             // "Vergunning", "Kosten", "Proces"
  audience?: 'particulier' | 'zakelijk' | 'both'
  citySlug?: string            // optioneel: alleen tonen op specifieke stadspagina
  order?: number
}
```

**Migration note:** FAQ's zitten momenteel verspreid: 7 op particulier.html, 5 op zakelijk.html, 5 op aannemer-rotterdam.html. Centraliseren in CMS waar mogelijk.

---

## 8. `PageSettings` (homepage + landingen)

Voor pagina's die uit het CMS gestuurd worden — niet alle pagina's hoeven dit, sommige zijn template-driven (project-detail, kb-artikel).

```ts
interface PageContent {
  _id: string
  slug: string                 // "home", "particulier", "zakelijk", "over-miza", "contact"
  title: string                // pagina-titel intern
  seoTitle: string
  seoDescription: string
  seoImage?: ImageRef

  // Sections (composeerbaar)
  sections: PageSection[]
}

// Discriminated union — elke section een eigen type
type PageSection =
  | { _type: 'hero'; data: HeroData }
  | { _type: 'introStrip'; data: IntroStripData }
  | { _type: 'marquee'; data: MarqueeData }
  | { _type: 'dualAudience'; data: DualAudienceData }
  | { _type: 'stats'; data: StatsData }
  | { _type: 'projectsFeatured'; data: ProjectsFeaturedData }
  | { _type: 'process'; data: ProcessData }
  | { _type: 'testimonialCarousel'; data: TestimonialCarouselData }
  | { _type: 'serviceGrid'; data: ServiceGridData }
  | { _type: 'serviceShowcase'; data: ServiceShowcaseData }
  | { _type: 'recognitionCards'; data: RecognitionCardsData }
  | { _type: 'detailStrip'; data: DetailStripData }
  | { _type: 'kbTeaser'; data: KbTeaserData }
  | { _type: 'smFeed'; data: SmFeedData }
  | { _type: 'ctaSection'; data: CtaSectionData }
  | { _type: 'faqList'; data: FaqListData }
```

**Strategie:** Voor MVP — alleen `Settings`, `Project`, `Service`, `Testimonial`, `KbArticle`, `City`, `Faq` als CMS content types. Pagina-secties hardcoded in `app/[route]/page.tsx` componenten met content uit de bovenstaande types.

Pas in **fase 2 van CMS-werk** (later) breiden we uit naar volledig page-builder gedrag via `PageContent`.

---

## 9. Per pagina — welke data nodig

| Pagina | Content types nodig |
|---|---|
| `/` (home) | Settings + featured Projects (5) + Testimonials (featured) + KbArticles (top 3) |
| `/particulier` | Settings + Services (audience=particulier) + RecognitionCards (hardcoded) + Faqs (audience=particulier) |
| `/zakelijk` | Settings + Services (audience=zakelijk) + RecognitionCards (hardcoded) + Faqs (audience=zakelijk) |
| `/diensten/aanbouw` | Settings + Service (slug=aanbouw) + Projects (filter=aanbouw) + Faqs (related) |
| `/diensten/transformatie` | Settings + Service (slug=transformatie) + Projects (filter=transformatie) |
| `/projecten` | Settings + alle Projects |
| `/projecten/[slug]` | Settings + Project (by slug) + related Projects (3) |
| `/kennisbank` | Settings + alle KbArticles |
| `/kennisbank/[slug]` | Settings + KbArticle (by slug) + related (3) |
| `/over-miza` | Settings + statische content + Testimonials (1-2) |
| `/contact` | Settings + statische content |
| `/aannemer/[stad]` | Settings + City (by slug) + Projects (filter=city) + Testimonials (filter=city) |

---

## 10. Image-referenties

**Tijdens migratie (Fase 3):** Gebruik Unsplash-URLs uit de bron-HTML.

**Vanaf Fase 4 (CMS):** 
- Sanity: hot-linked `cdn.sanity.io` URLs via `@sanity/image-url`
- Payload: lokaal hosted of S3
- Markdown: in `public/images/`

**Voor `next/image`:** width/height altijd opgeven, of `fill` met aspect-ratio container.

---

## 11. Wat NIET dynamisch hoeft

- Tekst van trustbar (kan in Settings, maar mag ook hardcoded met override-mogelijkheid)
- Navigatie items in header/footer — hardcoded in `lib/constants.ts`
- Recognition cards op particulier/zakelijk — hardcoded
- Process steps — hardcoded (verandert zelden)
- 404 / error pages — hardcoded

Doel: CMS-overhead alleen waar de klant het echt regelmatig wil updaten (projecten, kb-artikelen, testimonials, settings).
