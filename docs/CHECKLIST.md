# Migratie checklist

> Vink af `[x]` zodra een onderdeel klaar is. De agent gebruikt dit document als bron-van-waarheid voor wat al gedaan is en mag dus niet opnieuw bouwen wat hier groen staat.

---

## Fase 1 — Setup & design tokens

- [x] Next.js project aangemaakt met `create-next-app` (TS + Tailwind + App Router + ESLint + src + alias) — `app/` verplaatst naar `src/app/`, `@/*` alias gefixt naar `./src/*`
- [x] Dependencies geïnstalleerd: `clsx`, `lucide-react`
- [x] ~~`tailwind.config.ts` vervangen~~ → Tokens uit `DESIGN.md` opgezet via `@theme` in `globals.css` (scaffold is **Tailwind v4**, geen `tailwind.config.ts`; besluit Ian 2026-06-04). Tokennamen identiek aan `DESIGN.md`.
- [x] `app/globals.css` vervangen met tokens uit `DESIGN.md` (v4 `@theme`-variant)
- [x] `Inter` font ingeladen via `next/font/google` in `app/layout.tsx`
- [x] `html lang="nl"` ingesteld
- [x] Folder-structuur uit `STRUCTURE.md` aangemaakt (`components/{layout,sections,ui}`, `lib/{cms,utils}`, `types`, `data/mock`)
- [x] `npm run build` slaagt zonder errors of warnings (+ `npm run lint` schoon; lint-script gefixt naar `eslint .`)
- [x] Tailwind autocomplete werkt op `bg-accent-yellow` — geverifieerd: utility + hex `#4a7b3f` aanwezig in gecompileerde CSS
- [x] Test-pagina toont "Miza Group" in Inter font, zwart op paper bg

---

## Fase 2 — Layout & shared componenten

### UI primitives
- [x] `Button.tsx` (6 variants: primary, cta, ghost, dark, zakelijk, outline)
- [x] `Container.tsx` (default + narrow)
- [x] `Eyebrow.tsx` (default/particulier/zakelijk/light)
- [x] `SectionHeader.tsx`
- [x] `Tag.tsx`
- [x] `Counter.tsx` (count-up, IO, NL-notatie, reduced-motion)
- [x] `FadeUp.tsx`
- [x] `JsonLd.tsx`

### Layout componenten
- [x] `Trustbar.tsx`
- [x] `Header.tsx` (sticky met hover-dropdowns + caret-animatie)
- [x] `MobileMenu.tsx` (toggle + overlay, co-located client state)
- [x] `Footer.tsx`
- [x] `SocialIcons.tsx` (alle 4 SVG paths letterlijk uit bron)
- [x] `WhatsAppFab.tsx` (met pulse animation + tooltip)

### Root layout
- [x] `app/layout.tsx` met Trustbar + Header + children + Footer + WhatsAppFab
- [x] `app/not-found.tsx`
- [x] `app/error.tsx`
- [x] Settings-data in `src/data/settings.ts` met placeholders (shape = CONTENT.md Settings)
- [x] Mobile menu open/sluit + body-scroll lock
- [x] Escape-toets sluit mobile menu
- [x] WhatsApp tooltip toont op hover (desktop, verborgen < md)
- [ ] Lighthouse A11y ≥ 95 op test-pagina — **nog niet gemeten** (geen headless Chrome in CLI). A11y-basis staat: `lang="nl"`, semantische `header/nav/main/footer`, `aria-label`/`aria-expanded`/`aria-controls`/`aria-hidden`. Meten in fase 6.

---

## Fase 3 — Statische pagina's (mock data)

### Section componenten
- [x] `Hero.tsx` (homepage variant)
- [x] `SubHero.tsx` (met foto-achtergrond + audience-accent + breadcrumb)
- [x] `CityHero.tsx`
- [x] `ProjectHero.tsx`
- [x] `IntroStrip.tsx`
- [x] `Marquee.tsx` (puur CSS, geen client-JS nodig)
- [x] `DualAudience.tsx`
- [x] `Stats.tsx` (met count-up)
- [x] `ProjectsGridFeature.tsx` (1+2 layout)
- [x] `ProjectsGridTriple.tsx`
- [x] `Process.tsx` (4-step en 5-step varianten)
- [x] `ServiceGrid.tsx`
- [x] `ServiceShowcase.tsx` (fotowissel)
- [x] `TestimonialCarousel.tsx`
- [x] `RecognitionCards.tsx`
- [x] `DetailStrip.tsx`
- [x] `BeforeAfter.tsx` (sleepbare slider, muis + touch)
- [x] `KbGrid.tsx`
- [x] `Faq.tsx`
- [x] `SmFeed.tsx`
- [x] `PullQuote.tsx`
- [x] `CtaSection.tsx`
- [x] `ContactForm.tsx`
- [x] **Extra (niet in originele lijst, wel nodig):** `Split.tsx`, `Pillars.tsx`, `Benefits.tsx`, `TestimonialGrid.tsx`, `ProjectsFilter.tsx`, `KbFilter.tsx`

### UI primitives (vervolg)
- [x] `ProjectCard.tsx` (4 sizes)
- [x] `ServiceCard.tsx`
- [x] `KbCard.tsx`
- [x] `TestimonialCard.tsx` (gedeeld door carousel + grid)
- [x] `NeighborhoodCard.tsx`

### Routes
- [x] `app/page.tsx` (homepage) — alle secties renderen, build + lint groen
- [x] `app/particulier/page.tsx` (showcase, herkenning, detailstrip, split, 5-staps proces, faq, projecten, testimonials, cta)
- [x] `app/zakelijk/page.tsx` (servicegrid, pijlers, detailstrip, split, projecten, testimonials, cta)
- [x] `app/diensten/aanbouw/page.tsx`
- [x] `app/diensten/transformatie/page.tsx`
- [x] `app/projecten/page.tsx` (met filter, URL-param `?filter=`)
- [x] `app/projecten/[slug]/page.tsx` (+ `generateStaticParams`)
- [x] `app/kennisbank/page.tsx` (met filter)
- [x] `app/kennisbank/[slug]/page.tsx` (+ `generateStaticParams`)
- [x] `app/over-miza/page.tsx`
- [x] `app/contact/page.tsx`
- [x] `app/aannemer/[stad]/page.tsx` (+ `generateStaticParams`, Rotterdam + 4 stubs)

### Mock data
- [x] `src/data/mock/home.ts`
- [x] `src/data/mock/projects.ts` (6 projecten)
- [x] `src/data/mock/testimonials.ts` (5 quotes)
- [x] `src/data/mock/kbArticles.ts` (5 artikelen)
- [x] `src/data/mock/services.ts` (particulier-showcase + zakelijk-diensten)
- [x] `src/data/mock/cities.ts` (Rotterdam volledig + Den Haag/Utrecht/Amsterdam/Apeldoorn stubs)

> **Extra in fase 3 (fundament):** `next.config.ts` Unsplash remote images, `types/cms.ts` uitgebreid met alle content-types, `globals.css` hero-achtergrond utilities.

### Verificatie
- [x] Alle 11 routes renderen (`npm run build` genereert 28 statische pagina's, alle dev-routes geven HTTP 200)
- [x] Interne navigatie werkt (alle links zijn `next/link` `<Link>` of `<a>` voor tel/mail/extern)
- [x] Form submit toont alleen `console.log` (echte submit via `/api/contact` komt in fase 6)
- [x] Carousel / voor-na slider / showcase / filters: **geïmplementeerd** conform bron-`scripts.js` (autoplay+dots+pijlen+swipe, drag-slider, fotowissel, multi-group AND-filter met `?filter=` URL-param), build + lint groen
- [ ] **Handmatige browser-QA nog te doen** (verschoven naar fase 6): responsive visueel checken op 375/768/1280, en interactieve componenten klikken-testen. Build/types/lint zijn groen, maar dit is niet per breakpoint visueel geverifieerd.

---

## Fase 4 — CMS integratie

> Pas starten na invullen van `CMS.md` invulblok.

- [ ] CMS-keuze bevestigd en `CMS.md` ingevuld
- [ ] CMS dependencies geïnstalleerd
- [ ] `.env.local` aangemaakt + `.env.example` gecommit
- [ ] Settings schema + singleton (zonder create/delete)
- [ ] Project schema
- [ ] Service schema
- [ ] Testimonial schema
- [ ] KbArticle schema (met portable text/rich text)
- [ ] City schema
- [ ] Faq schema
- [ ] Studio route aangemaakt (`/studio`)
- [ ] Types gegenereerd of handmatig in `types/cms.ts`
- [ ] CMS client + queries in `lib/cms/`
- [ ] Fetchers in `lib/cms/fetchers.ts` (typed)
- [ ] Settings ingevuld met echte placeholders (telefoon, email, social URLs)
- [ ] 1 voorbeeld Project gemigreerd uit bron
- [ ] 1 voorbeeld KbArticle gemigreerd
- [ ] 3 Testimonials in CMS
- [ ] Alle pagina's lezen uit CMS (geen mock-imports meer)
- [ ] Build slaagt zonder type-errors

---

## Fase 5 — Content migratie + dynamische routes

- [ ] `generateStaticParams` voor `projecten/[slug]`
- [ ] `generateStaticParams` voor `kennisbank/[slug]`
- [ ] `generateStaticParams` voor `aannemer/[stad]`
- [ ] Alle bron-projecten gemigreerd (minimaal 5)
- [ ] Alle bron-KB artikelen gemigreerd (3+)
- [ ] Rotterdam stadspagina volledig in CMS
- [ ] Den Haag, Utrecht, Amsterdam stub-pagina's (zodat links werken)
- [ ] `app/sitemap.ts` werkt en bevat alle routes
- [ ] `app/robots.ts` correct
- [ ] Filter op projecten gebruikt CMS data + URL params
- [ ] Geen 404's op interne links
- [ ] Build pre-rendert alle dynamische pagina's

---

## Fase 6 — SEO, performance, deploy

### Metadata
- [ ] `generateMetadata` op alle pagina's (canonical, OG, Twitter)
- [ ] Title-templates correct ("X | Miza Group")
- [ ] Description per pagina uniek (geen duplicates)
- [ ] OG-images: static fallback + dynamische OG voor projecten/KB

### Schema.org
- [ ] Organization schema in root layout
- [ ] Article schema op project-detail
- [ ] Article schema op KB-artikel
- [ ] GeneralContractor + FAQPage op stadspagina
- [ ] FAQPage op particulier/zakelijk waar FAQ's staan
- [ ] BreadcrumbList op detail-pagina's

### Performance
- [ ] Lighthouse Performance ≥ 90 op `/` (desktop)
- [ ] Lighthouse Performance ≥ 85 op `/` (mobile)
- [ ] Lighthouse A11y ≥ 95 op alle hoofdpagina's
- [ ] Lighthouse SEO = 100 op alle hoofdpagina's
- [ ] LCP image preloaded waar relevant
- [ ] Geen layout shift op marquee
- [ ] Bundle size: first-load JS < 150KB gzip

### Deploy
- [ ] GitHub repo aangemaakt en gepusht
- [ ] Vercel project verbonden met repo
- [ ] Env vars gezet in Vercel (alle 3 environments)
- [ ] Preview-deploy slaagt
- [ ] Resend account + domain-verificatie
- [ ] Contact form gestest in preview (mail komt aan)
- [ ] 301 redirects van oude `.html` URLs werken
- [ ] `mizagroup.nl` custom domain gekoppeld (na acceptatie)
- [ ] SSL certificaat actief
- [ ] Sitemap.xml bereikbaar
- [ ] Vercel Speed Insights toegevoegd

### Error pages
- [ ] `app/not-found.tsx` met juiste UX
- [ ] `app/error.tsx` met fallback
- [ ] `app/global-error.tsx`

---

## Post-launch

- [ ] Google Search Console: sitemap submitten
- [ ] Schema.org validator: groen op alle pagina-types
- [ ] Open Graph debugger check (Facebook + Twitter)
- [ ] PageSpeed Insights run
- [ ] 404-monitoring eerste 2 weken
- [ ] Contact form test door echte gebruiker
- [ ] Klant-training: hoe content updaten via CMS studio

---

## Rapportage-template per fase

Aan het eind van elke fase, geef de gebruiker (Ian) een korte status:

```
**Fase X afgerond.**
- Klaar: [opsomming]
- Open / nog te doen: [opsomming]
- Vragen aan Ian: [eventueel]
- Voorstel volgende stap: starten met Fase Y, naar verwachting Z uur werk.
```
