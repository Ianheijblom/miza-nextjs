# Component inventory

Alle componenten die gebouwd moeten worden, met props-spec, gedrag, en verwijzing naar bron-CSS/JS.

**Convention:** Server Component tenzij expliciet `'use client'` aangegeven.

---

## LAYOUT COMPONENTEN

### `Trustbar`

Dunne zwarte balk boven het menu met 4 USP-items en check-iconen.

**Bron:** `styles.css` `.trustbar` (regels ~2200) + alle pagina's

**Props:**
```ts
interface TrustbarProps {
  items?: Array<{ label: string }>
}
```

**Default items** (als geen props):
- 5-sterren reviews
- Duidelijke communicatie
- Vrijblijvende offerte
- Garantie op werkzaamheden

**Gedrag:**
- Niet sticky (header is sticky, trustbar scrollt mee weg)
- Op `md` viewport: 4 items zichtbaar
- Onder 540px: laatste item `hidden`
- Check-icoon is een groene circle met witte ✓

---

### `Header`

Sticky transparant-blurred header met logo, navigatie (met dropdowns), telefoonnummer en CTA-knop.

**Bron:** `styles.css` `.header-inner`, `.has-dropdown`, `.dropdown` (regels 58–250)

**Props:**
```ts
interface HeaderProps {
  settings: Settings
  activeRoute?: string  // bv. 'projecten' voor visueel onderstrepen
}
```

**Gedrag:**
- `position: sticky; top: 0`
- Achtergrond `bg-graphite/92 backdrop-blur-md`
- Dropdown opent op hover (desktop) — gebruik `group-hover` Tailwind
- Op `< 1024px`: nav en phone verbergen, hamburger zichtbaar
- Hamburger-toggle stuurt state naar `MobileMenu` via shared context of url-state

**Sub-componenten:**
- `NavDropdown` — Particulier/Zakelijk met items
- `Logo` — text-logo met `miza` + small `GROUP`

---

### `MobileMenu` `'use client'`

Full-screen overlay menu dat opent vanaf rechterkant.

**Bron:** `styles.css` `.mobile-menu`, `.mobile-nav` (regels ~250–400) + `scripts.js` openMenu/closeMenu

**Props:**
```ts
interface MobileMenuProps {
  settings: Settings
  isOpen: boolean
  onClose: () => void
}
```

**Gedrag:**
- Slidet in van rechts met transform
- Body krijgt `overflow-hidden` als open
- Escape-toets sluit menu (`useEffect` keyboard listener)
- Klik op een link sluit menu
- Sub-items getoond per category (Particulier/Zakelijk)

---

### `Footer`

Donkere footer met 4 kolommen (about + socials, particulier, zakelijk, bedrijf) + bottom bar.

**Bron:** `styles.css` `footer` (regels ~1365–1500) + alle pagina's

**Props:**
```ts
interface FooterProps {
  settings: Settings
}
```

**Structuur:**
- Column 1 (about): logo + beschrijving + `<SocialIcons />`
- Column 2: Particulier diensten (uit settings of hardcoded routes)
- Column 3: Zakelijk diensten
- Column 4: Bedrijfslinks
- Bottom bar: KvK + © year + Privacy/Voorwaarden links

---

### `SocialIcons`

Server component met 4 SVG-iconen (Instagram, Facebook, LinkedIn, TikTok).

**Bron:** `styles.css` `.social-icons` (regels ~2380)

**Props:**
```ts
interface SocialIconsProps {
  socials: Settings['socials']
}
```

**SVG-paths zijn in de bron-HTML te vinden** (zie `index.html` footer). Kopieer letterlijk de paths.

---

### `WhatsAppFab` `'use client'`

Vaste floating action button rechtsonder met pulsing ring.

**Bron:** `styles.css` `.whatsapp-fab`, `@keyframes whatsapp-pulse` (regels ~2310–2370)

**Props:**
```ts
interface WhatsAppFabProps {
  number: string  // E.164 zonder + (bv. '31101234567')
  label?: string  // default "Stuur ons een WhatsApp-bericht"
}
```

**Gedrag:**
- `position: fixed; bottom: 24px; right: 24px`
- Link naar `https://wa.me/${number}`
- Pulsing ring animation via `::after` pseudo-element
- Label-tooltip verschijnt op hover (desktop only, hidden op mobile)
- `target="_blank"`, `rel="noopener"`

---

## SECTIONS — Hero varianten

### `Hero` (homepage)

Donkere hero met radial gradient achtergrond, eyebrow, grote H1 en CTA-knoppen + meta-grid.

**Bron:** `styles.css` `.hero`, `.hero-content`, `.hero-meta` (regels ~500–700)

**Props:**
```ts
interface HeroProps {
  eyebrow: string
  title: string  // gebruikt <br /> voor regels
  lead: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  meta: Array<{ title: string; description: string }>
}
```

---

### `SubHero` (sub-pagina's)

Kleinere hero variant voor diensten/particulier/zakelijk/over-miza.

**Bron:** `styles.css` `.subhero`

**Props:**
```ts
interface SubHeroProps {
  eyebrow: string
  title: string
  lead: string
  ctas?: Array<{ label: string; href: string; variant?: 'primary' | 'ghost' | 'light' }>
  audienceAccent?: 'particulier' | 'zakelijk'  // beïnvloedt gradient-tint
}
```

---

### `CityHero`

Hero specifiek voor stadspagina's. Heeft city-stats grid eronder.

**Bron:** `aannemer-rotterdam.html` `.city-hero` (inline `<style>`)

**Props:**
```ts
interface CityHeroProps {
  cityName: string
  eyebrow: string  // bv. "Aannemer in Rotterdam"
  title: string
  lead: string
  ctas: Array<{ label: string; href: string; variant?: 'light' | 'ghost' }>
  stats: Array<{ value: string; label: string }>
}
```

---

### `ProjectHero`

Hero voor project-detail pagina met background image, breadcrumb en project-meta.

**Bron:** `project-detail.html` `.project-hero`

**Props:**
```ts
interface ProjectHeroProps {
  breadcrumb: Array<{ label: string; href?: string }>
  metaTag: { audience: 'particulier' | 'zakelijk'; type: string; year?: number }
  title: string
  heroImage: { src: string; alt: string }
}
```

---

## SECTIONS — Content blokken

### `IntroStrip`

Horizontale strip met 4 USP-items en check-iconen (lichte achtergrond).

**Bron:** `styles.css` `.intro-strip`

**Props:**
```ts
interface IntroStripProps {
  items: Array<{ label: string }>
}
```

---

### `Marquee` `'use client'`

Horizontale infinite-scroll strip met projectfoto's. Pauzeert op hover.

**Bron:** `styles.css` `.marquee`, `@keyframes marquee-scroll` + `index.html` marquee sectie

**Props:**
```ts
interface MarqueeProps {
  eyebrow?: string
  items: Array<{ image: string; label: string }>
}
```

**Gedrag:**
- CSS animation (48s linear infinite)
- Dupliceer items in render (kopie 1 + kopie 2) voor naadloze loop
- `aria-hidden="true"` op tweede kopie
- Edge-fades links/rechts (gradient overlays)
- Respect `prefers-reduced-motion`

---

### `DualAudience`

Twee grote cards (Particulier + Zakelijk) met images, tags en service-tags.

**Bron:** `styles.css` `.audience-grid`, `.audience-card`

**Props:**
```ts
interface DualAudienceProps {
  particulier: AudienceCard
  zakelijk: AudienceCard
}
interface AudienceCard {
  image: string
  imageAlt: string
  title: string
  description: string
  serviceTags: string[]
  ctaLabel: string
  ctaHref: string
}
```

---

### `Stats` `'use client'`

4-kolom grid met count-up animatie.

**Bron:** `styles.css` `.stats`, `.stat-value` + `scripts.js` animateCounter

**Props:**
```ts
interface StatsProps {
  items: Array<{
    value: number | string  // number triggert count-up, string toont as-is
    decimals?: number
    suffix?: string  // bv. "+"
    label: string
  }>
}
```

**Gedrag:**
- IntersectionObserver triggert count-up wanneer in beeld
- easeOutCubic over 1600ms
- NL number formatting (komma als decimal separator)

---

### `ProjectsGridFeature`

Layout voor 5 projecten: 1 grote + 1 medium + 3 kleine onderaan.

**Bron:** `styles.css` `.projects-grid-1`, `.projects-grid-2` + `index.html`

**Props:**
```ts
interface ProjectsGridFeatureProps {
  projects: Project[]  // exact 5 verwacht
  cta?: { label: string; href: string }
  headerEyebrow?: string
  headerTitle?: string
}
```

---

### `ProjectsGridTriple`

3-kolom grid voor "Vergelijkbaar werk" sectie.

**Bron:** `styles.css` `.projects-grid-3`

**Props:**
```ts
interface ProjectsGridTripleProps {
  projects: Project[]  // 3 verwacht
}
```

---

### `Process`

Donkere sectie met 4 of 5 process-stappen, elk met nummer + titel + beschrijving.

**Bron:** `styles.css` `.process-grid`, `.process-grid-5`, `.process-step`

**Props:**
```ts
interface ProcessProps {
  headerEyebrow: string
  headerTitle: string
  headerDescription?: string
  steps: Array<{
    number: string       // "01" of "01 · Week 1"
    title: string
    description: string
  }>
  variant?: 'dark' | 'light'  // dark = section-dark bg
}
```

---

### `ServiceGrid`

Statische 3-kolom (of 6 items 3×2) grid met service-cards.

**Bron:** `styles.css` `.service-grid`, `.service-card`

**Props:**
```ts
interface ServiceGridProps {
  services: Array<{
    href: string
    audience: 'particulier' | 'zakelijk'
    tag: string  // "Meest gevraagd"
    title: string
    description: string
    ctaLabel: string
  }>
}
```

---

### `ServiceShowcase` `'use client'`

Interactieve dienst-lijst links + grote fotowissel rechts (crossfade).

**Bron:** `styles.css` `.showcase`, `.showcase-list`, `.showcase-item`, `.showcase-stage` + `scripts.js` showcase logic

**Props:**
```ts
interface ServiceShowcaseProps {
  items: Array<{
    number: string  // "01 · Meest gevraagd"
    title: string
    description: string
    image: string
    imageAlt: string
    stageTag: string  // "Aanbouw · meest gevraagd"
    href?: string  // klikbaar naar detail
  }>
}
```

**Gedrag:**
- `onMouseEnter` op item activeert image + tag
- `onClick` navigeert (als `href`)
- Default actief: index 0
- Crossfade 600ms tussen images

---

### `TestimonialCarousel` `'use client'`

Carousel met 1 zichtbare testimonial, dots-indicator + prev/next-pijlen, autoplay 7s.

**Bron:** `styles.css` `.testimonial-carousel`, `.testimonial-track`, `.testimonial-dot` + `scripts.js` carousel logic

**Props:**
```ts
interface TestimonialCarouselProps {
  headerEyebrow?: string
  headerTitle?: string
  testimonials: Testimonial[]
  autoplay?: boolean  // default true
  interval?: number   // default 7000ms
}
interface Testimonial {
  quote: string
  authorName: string
  authorRole: string
  authorAvatar: string
  audience: 'particulier' | 'zakelijk'
}
```

**Gedrag:**
- transform translateX(-N*100%) op track
- 600ms slide transition cubic-bezier(0.65,0,0.35,1)
- Pauzeert autoplay op hover (mouseenter/leave)
- Touch swipe (touchstart/touchmove/touchend, threshold 50px)
- Op mobile: arrows hidden, dots links uitgelijnd

---

### `BeforeAfter` `'use client'`

Sleepbare before/after slider voor projectfoto's.

**Bron:** `styles.css` `.beforeafter`, `.beforeafter-handle`, `.beforeafter-knob` + `scripts.js` voor/na logic

**Props:**
```ts
interface BeforeAfterProps {
  beforeImage: string
  beforeAlt: string
  afterImage: string
  afterAlt: string
  beforeLabel?: string  // default "Voor"
  afterLabel?: string   // default "Na"
  caption?: string
}
```

**Gedrag:**
- Voor-image clip-path inset reageert op mouse/touch X
- Default 50%
- Handle vertical line + ronde knob met dubbele pijl
- `aspect-ratio: 16/10` desktop, `4/3` mobile
- Touch + mouse events

---

### `RecognitionCards`

3-kolom grid met "Herken je dit?"-cards.

**Bron:** `styles.css` `.recognition-grid`, `.recognition-card`

**Props:**
```ts
interface RecognitionCardsProps {
  headerEyebrow: string
  headerTitle: string
  headerDescription?: string
  cards: Array<{ title: string; description: string }>
}
```

---

### `DetailStrip`

4-kolom horizontale fotostrip met captions.

**Bron:** `styles.css` `.detail-strip-section`, `.detail-strip`, `.detail-strip-item`

**Props:**
```ts
interface DetailStripProps {
  items: Array<{ image: string; caption: string }>
}
```

---

### `KbGrid`

3- of 9-kolom kennisbank-cards grid.

**Bron:** `styles.css` `.kb-grid`, `.kb-card`

**Props:**
```ts
interface KbGridProps {
  articles: KbArticle[]
  columns?: 3 | 9  // default 3
}
```

---

### `Faq` 

Lijst met FAQ-items als `<details>` accordions.

**Bron:** `styles.css` `.faq-item`, `.faq-q`, `.faq-a`

**Props:**
```ts
interface FaqProps {
  headerEyebrow?: string
  headerTitle?: string
  headerDescription?: string
  items: Array<{ question: string; answer: string }>
}
```

**Note:** Gebruik native `<details>` + `<summary>`. Geen JS nodig tenzij we fancy animatie willen — dan `'use client'`.

---

### `SmFeed`

Social media feed placeholder (Instagram/Facebook posts grid).

**Bron:** `styles.css` `.sm-feed-section`, `.sm-feed-grid`, `.sm-feed-card` + `index.html` SM-feed sectie

**Props:**
```ts
interface SmFeedProps {
  handle: string  // "@mizagroup_bouw · live feed"
  posts: Array<{
    image: string
    platform: 'instagram' | 'facebook'
    caption: string
    likes: number
    url: string
  }>
  placeholderNote?: string  // "Placeholder — wordt automatisch gevuld zodra..."
}
```

**Toekomst:** Vervangen door Elfsight widget of Instagram Graph API integratie. Component-API blijft hetzelfde.

---

### `PullQuote`

Grote quote met author-attributie.

**Bron:** `styles.css` `.pull-quote`

**Props:**
```ts
interface PullQuoteProps {
  quote: string
  authorName: string
  authorRole?: string
}
```

---

### `CtaSection`

Donkere CTA-sectie met split layout: tekst+contactopties links, form rechts.

**Bron:** `styles.css` `.cta-section`, `.cta-grid`, `.contact-options`

**Props:**
```ts
interface CtaSectionProps {
  eyebrow: string
  title: string
  description: string
  settings: Settings  // voor telefoon/email
  form: ContactFormProps  // doorgegeven aan ContactForm
}
```

---

### `ContactForm` `'use client'`

Het contactformulier, donkere variant op dark bg of lichte variant op contact-page.

**Bron:** `styles.css` `.cta-form`, `.form-light`, `.form-submit`

**Props:**
```ts
interface ContactFormProps {
  eyebrow: string
  title: string
  variant?: 'dark' | 'light'  // default dark
  fields?: Array<'naam' | 'telefoon' | 'email' | 'plaats' | 'projectType' | 'bericht'>
  projectTypes?: string[]  // dropdown opties
  successMessage?: string
}
```

**Gedrag:**
- Submit naar `/api/contact` POST
- Server-side: email versturen via Resend (of SMTP)
- Client toont success/error state
- Native HTML5 validatie + custom errors

---

## UI PRIMITIVES

### `Button`

```ts
interface ButtonProps {
  href?: string  // als gezet, rendert <Link>; anders <button>
  variant?: 'primary' | 'cta' | 'ghost' | 'dark' | 'zakelijk' | 'outline'
  size?: 'sm' | 'md'
  fullWidth?: boolean
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
}
```

**Variants mapping naar Tailwind:**
- `cta` (was btn-light): `bg-accent-yellow-bright text-graphite font-semibold shadow-cta hover:bg-accent-yellow hover:text-snow hover:shadow-cta-hover`
- `primary`: `bg-accent-yellow text-paper hover:bg-accent-yellow-deep`
- `ghost`: `bg-transparent text-paper border border-line-on-dark hover:border-paper`
- ... (zie bron `styles.css` `.btn-*`)

---

### `Container`

```ts
interface ContainerProps {
  variant?: 'default' | 'narrow'  // 1280 / 880 max-width
  className?: string
  children: React.ReactNode
}
```

---

### `Eyebrow`

Klein label boven sectie-titels.

```ts
interface EyebrowProps {
  children: React.ReactNode
  variant?: 'default' | 'particulier' | 'zakelijk' | 'light'
}
```

---

### `SectionHeader`

Combinatie van eyebrow + h2 + optionele beschrijving.

```ts
interface SectionHeaderProps {
  eyebrow?: string
  title: React.ReactNode  // accept JSX voor <br />
  description?: string
  variant?: 'default' | 'particulier' | 'zakelijk' | 'light'
  align?: 'left' | 'center'
}
```

---

### `Tag`

Audience-tag of service-tag.

```ts
interface TagProps {
  variant: 'particulier' | 'zakelijk' | 'service' | 'meta'
  withDot?: boolean
  children: React.ReactNode
}
```

---

### `ProjectCard`

```ts
interface ProjectCardProps {
  project: Project
  size: 'large' | 'medium' | 'small' | 'tile'
}
```

---

### `ServiceCard`

```ts
interface ServiceCardProps {
  service: Service
  audience: 'particulier' | 'zakelijk'
}
```

---

### `KbCard`

```ts
interface KbCardProps {
  article: KbArticle
}
```

---

### `Counter` `'use client'`

Count-up nummer met IntersectionObserver trigger.

```ts
interface CounterProps {
  target: number
  decimals?: number
  duration?: number  // default 1600ms
  className?: string
}
```

---

### `FadeUp` `'use client'`

Wrapper die kinderen fade-in animeert wanneer in beeld.

```ts
interface FadeUpProps {
  children: React.ReactNode
  delay?: number  // ms
  className?: string
}
```

---

## Component-bouwvolgorde (binnen Fase 2 & 3)

1. UI primitives eerst (Button, Container, Eyebrow, Tag, SectionHeader)
2. Layout (Trustbar, Header, MobileMenu, Footer, SocialIcons, WhatsAppFab)
3. Hero varianten
4. Eenvoudige sections (IntroStrip, RecognitionCards, DetailStrip, PullQuote)
5. Card-componenten (ProjectCard, ServiceCard, KbCard)
6. Grids (ProjectsGridFeature, ProjectsGridTriple, KbGrid, ServiceGrid)
7. Interactieve sections (Marquee, Stats, TestimonialCarousel, ServiceShowcase, BeforeAfter)
8. Composite sections (DualAudience, Process, SmFeed, CtaSection, ContactForm)
