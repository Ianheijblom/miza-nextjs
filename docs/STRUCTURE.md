# Project structuur

Next.js 14+ met App Router, TypeScript en `src/` directory.

---

## 1. Volledige folder-layout

```
miza-nextjs/
├── CLAUDE.md                  ← agent entry point
├── docs/                      ← deze migratie-docs
│   ├── AANPAK.md
│   ├── DESIGN.md
│   ├── STRUCTURE.md
│   ├── COMPONENTS.md
│   ├── CONTENT.md
│   ├── CMS.md
│   ├── SEO.md
│   ├── DEPLOYMENT.md
│   └── CHECKLIST.md
├── public/
│   ├── images/                ← lokale assets (logo's, fallbacks)
│   ├── favicon.ico
│   └── og-default.jpg
├── sanity/                    ← (alleen als Sanity wordt gekozen)
│   ├── schemas/
│   │   ├── index.ts
│   │   ├── settings.ts
│   │   ├── page.ts
│   │   ├── service.ts
│   │   ├── project.ts
│   │   ├── testimonial.ts
│   │   ├── kbArticle.ts
│   │   ├── city.ts
│   │   └── faq.ts
│   ├── sanity.config.ts
│   └── lib/
│       └── env.ts
├── src/
│   ├── app/                   ← Routes (App Router)
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # homepage
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── particulier/
│   │   │   └── page.tsx
│   │   ├── zakelijk/
│   │   │   └── page.tsx
│   │   ├── diensten/
│   │   │   ├── aanbouw/
│   │   │   │   └── page.tsx
│   │   │   └── transformatie/
│   │   │       └── page.tsx
│   │   ├── projecten/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── kennisbank/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── over-miza/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── aannemer/
│   │   │   └── [stad]/
│   │   │       └── page.tsx
│   │   ├── studio/
│   │   │   └── [[...tool]]/
│   │   │       └── page.tsx              # Sanity studio (optioneel)
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts              # contactform submit
│   │
│   ├── components/
│   │   ├── layout/                       # Site-wide chrome
│   │   │   ├── Header.tsx
│   │   │   ├── Trustbar.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── SocialIcons.tsx
│   │   │   └── WhatsAppFab.tsx
│   │   │
│   │   ├── sections/                     # Page sections (re-usable blocks)
│   │   │   ├── Hero.tsx
│   │   │   ├── SubHero.tsx
│   │   │   ├── CityHero.tsx
│   │   │   ├── ProjectHero.tsx
│   │   │   ├── IntroStrip.tsx
│   │   │   ├── Marquee.tsx
│   │   │   ├── DualAudience.tsx
│   │   │   ├── Stats.tsx
│   │   │   ├── ProjectsGridFeature.tsx
│   │   │   ├── ProjectsGridTriple.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── ServiceGrid.tsx
│   │   │   ├── ServiceShowcase.tsx
│   │   │   ├── TestimonialCarousel.tsx
│   │   │   ├── RecognitionCards.tsx
│   │   │   ├── DetailStrip.tsx
│   │   │   ├── BeforeAfter.tsx
│   │   │   ├── KbGrid.tsx
│   │   │   ├── Faq.tsx
│   │   │   ├── SmFeed.tsx
│   │   │   ├── PullQuote.tsx
│   │   │   ├── CtaSection.tsx
│   │   │   └── ContactForm.tsx
│   │   │
│   │   └── ui/                           # Atoom-niveau primitives
│   │       ├── Button.tsx
│   │       ├── Container.tsx
│   │       ├── Eyebrow.tsx
│   │       ├── SectionHeader.tsx
│   │       ├── Tag.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── ServiceCard.tsx
│   │       ├── KbCard.tsx
│   │       ├── NeighborhoodCard.tsx
│   │       ├── Counter.tsx
│   │       └── FadeUp.tsx
│   │
│   ├── lib/
│   │   ├── cms/
│   │   │   ├── client.ts                 # CMS-client setup
│   │   │   ├── queries.ts                # CMS queries (GROQ / GraphQL)
│   │   │   └── fetchers.ts               # typed fetch-functions
│   │   ├── utils/
│   │   │   ├── cn.ts                     # clsx wrapper
│   │   │   ├── format.ts                 # number/date formatters (NL locale)
│   │   │   └── seo.ts                    # metadata helpers
│   │   └── constants.ts                  # routes, breakpoints, etc.
│   │
│   ├── types/
│   │   ├── cms.ts                        # Content type definitions
│   │   ├── components.ts                 # Shared component prop types
│   │   └── index.ts                      # Re-exports
│   │
│   └── data/
│       ├── settings.ts                   # Fallback/default settings
│       └── mock/                         # Mock-data tijdens fase 3 (voor CMS)
│           ├── home.ts
│           ├── particulier.ts
│           ├── zakelijk.ts
│           ├── projects.ts
│           ├── testimonials.ts
│           ├── kbArticles.ts
│           ├── cities.ts
│           └── services.ts
│
├── .env.local                            ← NOOIT committen
├── .env.example                          ← Template voor env-vars
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 2. Routing-tabel

| URL pad | Route file | Bron-HTML | Pre-render? |
|---|---|---|---|
| `/` | `app/page.tsx` | `index.html` | Static |
| `/particulier` | `app/particulier/page.tsx` | `particulier.html` | Static |
| `/zakelijk` | `app/zakelijk/page.tsx` | `zakelijk.html` | Static |
| `/diensten/aanbouw` | `app/diensten/aanbouw/page.tsx` | `dienst-aanbouw.html` | Static |
| `/diensten/transformatie` | `app/diensten/transformatie/page.tsx` | `dienst-transformatie.html` | Static |
| `/projecten` | `app/projecten/page.tsx` | `projecten.html` | Static, filter via URL params |
| `/projecten/[slug]` | `app/projecten/[slug]/page.tsx` | `project-detail.html` | SSG met `generateStaticParams` |
| `/kennisbank` | `app/kennisbank/page.tsx` | `kennisbank.html` | Static |
| `/kennisbank/[slug]` | `app/kennisbank/[slug]/page.tsx` | `kennisbank-artikel.html` | SSG |
| `/over-miza` | `app/over-miza/page.tsx` | `over-miza.html` | Static |
| `/contact` | `app/contact/page.tsx` | `contact.html` | Static (form via API route) |
| `/aannemer/[stad]` | `app/aannemer/[stad]/page.tsx` | `aannemer-rotterdam.html` | SSG |
| `/studio/[[...tool]]` | `app/studio/...` | n.v.t. | Dynamisch (Sanity studio) |
| `/api/contact` | `app/api/contact/route.ts` | n.v.t. | API route |

---

## 3. Component-laag conventies

### `components/layout/` — Site-wide chrome
- **Doel:** Persistent op elke pagina (header, footer, FAB)
- Voornamelijk **Server Components**. Alleen `MobileMenu` en `WhatsAppFab` zijn `'use client'`.
- Vertrouwen op `settings` data (gefetcht in root layout) via props of context.

### `components/sections/` — Page sections
- **Doel:** Grote herbruikbare blokken die een pagina opbouwen
- Props gestructureerd volgens content-shapes uit `CONTENT.md`
- **Server Components by default.** Maar:
  - `Marquee` — `'use client'` (CSS animation, hover-pauze)
  - `Stats` — `'use client'` (IntersectionObserver count-up)
  - `TestimonialCarousel` — `'use client'`
  - `ServiceShowcase` — `'use client'`
  - `BeforeAfter` — `'use client'`
  - `Faq` — `'use client'` (alleen als IntersectionObserver of fancy animations, anders gewoon `<details>`)
  - `ContactForm` — `'use client'`

### `components/ui/` — Atoom-primitives
- **Doel:** Kleine bouwstenen die in meerdere sections gebruikt worden
- Server Components tenzij interactief
- `Counter`, `FadeUp` zijn `'use client'`

---

## 4. Data-flow

```
CMS (Sanity/Payload/...)
    ↓
lib/cms/fetchers.ts   ← typed fetch functions
    ↓
app/[route]/page.tsx  ← async server component, fetches data
    ↓ props
components/sections/* ← rendert section met content-props
    ↓
components/ui/*       ← atomic UI rendering
```

**Regel:** Fetch-calls **alleen in `page.tsx`** of `layout.tsx`. Sections krijgen data via props. Geen `useEffect`-fetches in client components — als data nodig is in een client component, fetch het in de parent (server) en geef door als prop.

---

## 5. Imports — alias

`tsconfig.json` heeft `"paths": { "@/*": ["./src/*"] }`.

Gebruik altijd:
```ts
import { Button } from '@/components/ui/Button'
import { getProject } from '@/lib/cms/fetchers'
import type { Project } from '@/types/cms'
```

Nooit:
```ts
import { Button } from '../../../components/ui/Button' // ❌
```

---

## 6. Type-definities

**Locatie:** `src/types/`.

```ts
// types/cms.ts
export interface Settings { /* ... */ }
export interface Project { /* ... */ }
export interface KbArticle { /* ... */ }
export interface Testimonial { /* ... */ }
export interface City { /* ... */ }
export interface Service { /* ... */ }
export interface Faq { /* ... */ }
```

Zie `CONTENT.md` voor de exacte velden per type.

---

## 7. Wat NOOIT in `app/` komt

- Geen `'use client'` direct in `app/[route]/page.tsx` — pagina's blijven server components, client-logica gaat in `components/`
- Geen styling — alleen Tailwind classes via JSX
- Geen API-secrets — die horen in `.env.local` en worden via `process.env.*` benaderd in `lib/cms/client.ts`
- Geen test-bestanden — als er tests komen, in `__tests__/` co-located

---

## 8. Build output

Na `npm run build`:
- Alle statische routes pre-rendered → HTML in `.next/server/app/`
- Alle dynamische routes met `generateStaticParams` ook pre-rendered
- Image optimization via `next/image` (Vercel CDN)

Verwacht: snelle TTI, kleine bundle (header + footer + 1 client component = ~80–120KB gzipped first load).
