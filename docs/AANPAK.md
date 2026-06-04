# Plan van aanpak

De migratie is opgedeeld in **zes fasen**. Werk ze in volgorde af. Na elke fase: vink het in `CHECKLIST.md` af en geef een korte rapportage aan de gebruiker. Begin **niet** aan de volgende fase voordat de vorige groen is.

---

## Fase 1 — Setup & design tokens (1–2 uur)

**Doel:** Werkend Next.js project met design-tokens correct in Tailwind config.

### Stappen

1. **Verifieer** dat `create-next-app` is uitgevoerd met:
   - TypeScript: ja
   - Tailwind: ja
   - App Router: ja
   - ESLint: ja
   - `src/` directory: ja
   - Import alias `@/*`: ja

2. **Installeer extra dependencies:**
   ```bash
   npm install clsx lucide-react
   npm install -D @types/node
   ```

3. **Configureer Tailwind** volgens `DESIGN.md`:
   - Vervang `tailwind.config.ts` met de extended config uit DESIGN.md
   - Vervang `app/globals.css` met de CSS-tokens + base styles uit DESIGN.md
   - Importeer Inter via `next/font` in `app/layout.tsx`

4. **Maak basis-folder-structuur** volgens `STRUCTURE.md`:
   ```
   src/
   ├── app/
   ├── components/
   │   ├── layout/
   │   ├── sections/
   │   └── ui/
   ├── lib/
   ├── types/
   └── data/mock/
   ```

5. **Verifieer** door `npm run dev` te draaien, een test-page op `/` met de heading "Miza Group" in correct Inter-font + zwart-op-paper kleur te tonen.

### Definition of Done
- `npm run build` slaagt zonder errors of warnings
- `npm run dev` toont test-page met correcte typografie en kleur
- Tailwind autocomplete werkt in `.tsx`-bestanden (controleer met `bg-accent-yellow`)

---

## Fase 2 — Layout & shared componenten (4–6 uur)

**Doel:** Header, footer, mobile menu, trustbar, WhatsApp FAB, social icons werken op een lege pagina.

### Stappen

1. **Lees** `COMPONENTS.md` sectie "Layout componenten" volledig
2. **Bouw in volgorde:**
   - `components/layout/Trustbar.tsx`
   - `components/layout/Header.tsx` (sticky, met dropdown nav)
   - `components/layout/MobileMenu.tsx` (`'use client'`)
   - `components/layout/Footer.tsx` (incl. SocialIcons)
   - `components/layout/WhatsAppFab.tsx` (`'use client'` voor pulse-animatie)
   - `components/layout/SocialIcons.tsx` (server component, inline SVG)

3. **Bouw de root layout** `app/layout.tsx` die alle bovenstaande inlaadt + Inter font + metadata defaults.

4. **Settings-data:** lees voorlopig uit `src/data/settings.ts` (zal later vervangen worden door CMS-call). Shape:
   ```ts
   export const settings = {
     phone: '010 123 4567',
     phoneRaw: '0101234567',
     email: 'info@mizagroup.nl',
     whatsapp: '31101234567',
     socials: {
       instagram: '#instagram',
       facebook: '#facebook',
       linkedin: '#linkedin',
       tiktok: '#tiktok',
     },
     kvk: '12345678',
   }
   ```

5. **Test op een lege pagina:** alle vier de elementen (trustbar, header, WhatsApp FAB, footer) renderen correct op desktop én mobile (DevTools responsive).

### Definition of Done
- Visuele match met bron-HTML op alle viewports
- Mobile menu opent/sluit, Escape-toets sluit, body-scroll wordt geblokkeerd
- Hover-states werken (header links, social icons, WhatsApp tooltip)
- Lighthouse accessibility ≥ 95

---

## Fase 3 — Statische pagina's hardcoded migreren (4–6 uur)

**Doel:** Alle 11 bron-pagina's gemigreerd naar `app/`-routes met **mock data**. Nog geen CMS.

### Stappen

1. **Bouw eerst de "section componenten"** uit `COMPONENTS.md` sectie "Sections":
   - `Hero` (varianten: home, subhero, project-hero, city-hero)
   - `IntroStrip`
   - `Marquee` (`'use client'`)
   - `DualAudience`
   - `Stats` (met count-up, `'use client'`)
   - `ProjectsGrid` (1+2 layout en 3-grid layout)
   - `Process` (4-step en 5-step varianten)
   - `TestimonialCarousel` (`'use client'`)
   - `ServiceShowcase` (`'use client'`)
   - `ServiceGrid` (statische grid)
   - `RecognitionCards`
   - `DetailStrip`
   - `KbCards`
   - `Faq` (`'use client'` voor `<details>` polyfill)
   - `BeforeAfter` (`'use client'`)
   - `SmFeed` (placeholder grid)
   - `CtaSection` (met `ContactForm`)
   - `ContactForm` (`'use client'`)

2. **Maak de pagina-routes** in `app/`:
   ```
   app/
   ├── page.tsx                          ← index.html
   ├── particulier/page.tsx
   ├── zakelijk/page.tsx
   ├── diensten/
   │   ├── aanbouw/page.tsx              ← dienst-aanbouw.html
   │   └── transformatie/page.tsx        ← dienst-transformatie.html
   ├── projecten/
   │   ├── page.tsx                      ← projecten.html
   │   └── [slug]/page.tsx               ← project-detail.html
   ├── kennisbank/
   │   ├── page.tsx                      ← kennisbank.html
   │   └── [slug]/page.tsx               ← kennisbank-artikel.html
   ├── over-miza/page.tsx
   ├── contact/page.tsx
   └── aannemer/[stad]/page.tsx          ← aannemer-rotterdam.html template
   ```

3. **Vul elke pagina** met de section-componenten in dezelfde volgorde als de bron-HTML.

4. **Gebruik mock-data uit `src/data/mock/`** — exact volgens shapes in `CONTENT.md`. Voor `aannemer/[stad]` start met enkel `rotterdam` in de mock-array.

### Definition of Done
- Alle 11 routes (waarvan 2 dynamisch met static params) renderen
- Visueel exact gelijk aan bron op `lg` viewport (1280px)
- Mobile-rendering werkt op alle pagina's
- Navigatie tussen pagina's werkt (alle interne links omgezet naar `<Link>`)
- Voor/na slider werkt op project-detail
- Carousel autoplay + arrows werken op homepage
- Showcase fotowissel werkt op particulier
- Form submit toont alleen `console.log` (echte submit komt later)

---

## Fase 4 — CMS integratie (4–8 uur, CMS-afhankelijk)

**Doel:** Mock-data vervangen door echte CMS-calls. Studio of admin draait lokaal.

**Lees eerst:** `CMS.md` voor de gekozen CMS + schemas.

### Stappen (CMS-agnostisch, met Sanity-voorbeeld)

1. **Installeer CMS-client** (voorbeeld voor Sanity):
   ```bash
   npm install @sanity/client @sanity/image-url
   npm install -D sanity @sanity/vision
   ```

2. **Definieer schemas** in `sanity/schemas/`:
   - `settings.ts` (singleton)
   - `page.ts` (Hero + sections)
   - `service.ts`
   - `project.ts` (met before/after image)
   - `testimonial.ts`
   - `kbArticle.ts`
   - `city.ts` (voor stadspagina's)
   - `faq.ts`

   Schema-velden exact volgens `CONTENT.md`.

3. **Maak een Sanity studio route** `app/studio/[[...tool]]/page.tsx` zodat de klant via `/studio` content kan beheren.

4. **Bouw de data-fetch laag** in `lib/cms/`:
   - `client.ts` — Sanity-client met env-vars
   - `queries.ts` — GROQ queries per content type
   - `fetchers.ts` — typed fetch-functies (`getPage(slug)`, `getProject(slug)`, etc.)

5. **TypeScript types genereren** uit Sanity schemas of via `sanity-codegen`.

6. **Vervang mock-imports in pagina's** door echte fetch-calls. Voorbeeld:
   ```tsx
   // before
   import { mockHomeContent } from '@/data/mock/home'
   // after
   import { getHomeContent } from '@/lib/cms/fetchers'
   const data = await getHomeContent()
   ```

7. **Vul Settings-singleton** met de echte waarden (telefoon, e-mail, WhatsApp, socials, KvK).

### Definition of Done
- Studio op `/studio` draait, alle schemas zijn editable
- Settings ingevuld met echte waarden
- Minstens 1 voorbeeld-Project, 1 KB-artikel, 3 Testimonials gemigreerd uit bron
- Alle pagina's lezen uit CMS, geen mock-imports meer in `app/`
- Build slaagt zonder type-errors

---

## Fase 5 — Dynamische routes + content overzetten (3–5 uur)

**Doel:** Alle bron-content is overgezet naar CMS. Sitemap genereert correct.

### Stappen

1. **Genereer `generateStaticParams`** voor `projecten/[slug]`, `kennisbank/[slug]`, `aannemer/[stad]`. Pre-rendere alle bestaande content tijdens build.

2. **Migreer bron-content** naar CMS:
   - **Projecten** (uit `project-detail.html`): minstens 5 voorbeeldprojecten met titel, beschrijving, hero-image, gallery, beforeAfter, projectfacts, testimonial
   - **KB-artikelen**: 3+ artikelen uit `kennisbank.html` lijst, met rich-text body
   - **Testimonials**: alle 5 quotes uit homepage carousel
   - **Steden**: minstens Rotterdam (uit `aannemer-rotterdam.html`); Den Haag, Utrecht, Amsterdam als kopieën met aangepaste wijken/stats

3. **Bouw `app/sitemap.ts`** die dynamisch alle routes uit CMS leest.

4. **Bouw `app/robots.ts`** met `User-agent: *` en sitemap-link.

5. **Test filter op `/projecten`** — werkt zoals in bron (multi-group AND, URL-param support `?filter=particulier`).

### Definition of Done
- Geen 404's op interne links
- Sitemap.xml bevat alle dynamische routes
- Build genereert statisch alle dynamische pagina's (geen runtime fetches)
- Filter op projecten + kennisbank werkt identiek aan bron

---

## Fase 6 — SEO, performance, deploy (2–3 uur)

**Doel:** Productie-klare deploy op Vercel met alle SEO-elementen.

**Lees eerst:** `SEO.md` en `DEPLOYMENT.md`.

### Stappen

1. **Metadata API** per route — gebruik Next.js `generateMetadata` per pagina volgens `SEO.md`:
   - Unieke `title` en `description` per pagina
   - `openGraph` met images
   - `twitter` cards
   - `alternates.canonical`

2. **Schema.org markup** via `<script type="application/ld+json">` op:
   - Homepage: `GeneralContractor` + `Organization`
   - Projecten: `Article` met `image`
   - KB-artikelen: `Article` met `author`, `datePublished`
   - Stadspagina's: `LocalBusiness` met `areaServed`

3. **`next.config.ts`** image-optimalisatie:
   ```ts
   images: {
     remotePatterns: [
       { protocol: 'https', hostname: 'cdn.sanity.io' },
       { protocol: 'https', hostname: 'images.unsplash.com' }, // alleen tijdens dev
     ],
   }
   ```

4. **Performance audit**:
   - Lighthouse op alle hoofdpagina's: Performance ≥ 90, A11y ≥ 95, SEO 100
   - Geen layout shift op marquee, carousel
   - LCP image preloaded waar relevant

5. **Vercel deploy** volgens `DEPLOYMENT.md`:
   - Connect GitHub repo
   - Env vars instellen (Sanity project ID, dataset, token)
   - Preview-deploy testen
   - Custom domain configureren

6. **404 + error pages**:
   - `app/not-found.tsx`
   - `app/error.tsx`
   - `app/global-error.tsx`

### Definition of Done
- Productie-deploy op Vercel werkt
- Alle Lighthouse-scores ≥ 90 op desktop én mobile
- Sitemap bereikbaar op `/sitemap.xml`
- 404-page toont juiste UX
- Geen console errors of warnings in productie

---

## Werkprincipes tijdens elke fase

1. **Commit per logische eenheid** — niet één megagrote commit per fase
2. **Test in browser** na elke component — niet wachten tot eind van fase
3. **Lees bron-CSS exact** — Tailwind classes moeten 1-op-1 matchen, inclusief responsive en hover
4. **Bewaar de bouwkundige toon** — geen flashy animaties toevoegen die niet in de bron staan
5. **Bij twijfel: vraag het** — beter één vraag dan een verkeerde aanname die later teruggedraaid moet worden
