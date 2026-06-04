# Miza Group — Agent Guide

Welkom. Je werkt aan de migratie van de Miza Group website (een Nederlandse aannemer) van statische HTML naar Next.js. Dit document is je startpunt.

## ALTIJD eerst lezen

1. Dit document (`CLAUDE.md`) — invariants en conventies
2. `docs/AANPAK.md` — gefaseerde migratieplan, je werkt daaraan in volgorde
3. `docs/CHECKLIST.md` — actuele status, vink af zodra iets klaar is

Bij elke taak die te maken heeft met:
- **Styling/design** → `docs/DESIGN.md`
- **Een component bouwen** → `docs/COMPONENTS.md`
- **Een pagina structuren** → `docs/STRUCTURE.md` + `docs/CONTENT.md`
- **CMS-werk** → `docs/CMS.md`
- **SEO/meta** → `docs/SEO.md`
- **Deploy/env** → `docs/DEPLOYMENT.md`

## Wat is Miza Group

Aannemer in Nederland (Randstad: Rotterdam → Apeldoorn) voor zowel particuliere woningeigenaren als zakelijke opdrachtgevers (VvE's, vastgoedbeheerders, beleggers). Brand-toon: rustig, professioneel, vakkundig, zonder verrassingen. De website mirrort losjes de Refit Framer template maar dan ingetogener.

## Bron-codebase (referentie)

De huidige werkende statische site staat in de parent folder van dit Next.js project. Wanneer je iets moet bouwen, **lees eerst het bron-HTML/CSS/JS** voor exact gedrag en styling:

| Bron-bestand | Bevat |
|---|---|
| `../Miza design/index.html` | Hero, marquee, dual-audience, projects-grid, process, testimonial carousel, SM-feed, CTA |
| `../Miza design/particulier.html` | Service showcase met fotowissel |
| `../Miza design/zakelijk.html` | Vergelijkbaar met particulier, andere accent |
| `../Miza design/project-detail.html` | Voor/na slider, project-feiten sidebar, gallery |
| `../Miza design/projecten.html` | Filter (multi-group AND), projecten-grid |
| `../Miza design/kennisbank.html` + `kennisbank-artikel.html` | Article hub + detail page |
| `../Miza design/dienst-aanbouw.html` + `dienst-transformatie.html` | Service detail templates |
| `../Miza design/contact.html` | Contactformulier, lichte form variant |
| `../Miza design/over-miza.html` | Bedrijfsverhaal, team, certificeringen |
| `../Miza design/aannemer-rotterdam.html` | **Stadspagina template** voor SEO-doeleinden |
| `../Miza design/styles.css` | Alle styling (~2700 regels) — tokens in `:root` |
| `../Miza design/scripts.js` | Mobile menu, fade-in, count-up, filter, carousel, voor/na, showcase |

**Belangrijk:** Wanneer je een component bouwt, lees éérst de bron-CSS class (bv. `.testimonial-carousel`) zodat je niets weglaat. De CSS bevat ook responsive breakpoints en hover-states.

## Invariants (niet onderhandelbaar)

1. **TypeScript overal.** Geen `.js` of `.jsx` in de app folder. Strict mode in `tsconfig.json`.
2. **Tailwind CSS** voor styling, geen losse `.css`-bestanden behalve `globals.css` met tokens.
3. **App Router** (Next.js 14+), niet de Pages Router.
4. **`next/image`** voor alle images, nooit `<img>` (behoudens inline SVG iconen).
5. **Server Components by default.** Voeg `'use client'` alleen toe waar nodig (carousel, voor/na slider, showcase, mobile menu, form).
6. **Mobile-first responsive.** Tailwind breakpoints: `sm:` 640, `md:` 768, `lg:` 1024, `xl:` 1280.
7. **Dutch content.** Alle UI-tekst en content is in het Nederlands. Voor strings die uit code komen: in TypeScript-bestanden mag Engels (variabelennamen), maar UI-strings altijd NL.
8. **No emojis in UI** behalve waar bewust ontworpen (✓ in trustbar).
9. **Nooit `prefers-reduced-motion` overslaan.** Marquee en carousel respecteren motion-preferences.
10. **Schema.org markup** op elke pagina (zie `docs/SEO.md`).

## Conventies

### Naamgeving
- Componenten: PascalCase, één component per bestand, `<ComponentName>.tsx`
- Hooks: camelCase met `use`-prefix, `useShowcase.ts`
- Utilities: camelCase, `formatPrice.ts`
- Types: PascalCase, in `types/` of `__types__/` co-located
- CSS klassen op DOM-elementen: alleen Tailwind utilities

### Imports
- Absolute imports via `@/` alias naar `src/`:
  ```ts
  import { Button } from '@/components/ui/Button'
  import type { Project } from '@/types/cms'
  ```
- Externe libs eerst, dan absolute interne imports, dan relatieve (geen)
- Lege regel tussen groepen

### Componenten
- Default export per bestand
- Props altijd typed met een `interface` boven het component
- Forwarded refs alleen waar nodig (form-inputs)
- Geen `React.FC` typing; gebruik gewone function declarations

### Tailwind
- Geen `@apply` in `.module.css` — gebruik utility classes direct
- Gebruik design tokens uit `tailwind.config.ts` (kleuren, fonts, spacing) — geen hex-values in JSX
- Lange klasselijsten: gebruik `clsx` (of `cva` voor variants)

## Placeholder-waarden in de huidige bron

Deze waarden staan momenteel als placeholder in de bron-HTML. De agent moet ze in het Next.js project plaatsen als **environment-driven** (uit CMS Settings of `.env.local`), **niet hardcoded**:

| Wat | Huidige placeholder | Waar |
|---|---|---|
| Telefoonnummer | `010 123 4567` | header, footer, contact, CTA |
| Tel-link | `tel:0101234567` | overal |
| E-mail | `info@mizagroup.nl` | footer, CTA |
| WhatsApp | `wa.me/31101234567` | floating button op elke pagina |
| Instagram URL | `#instagram` | footer + SM-feed |
| Facebook URL | `#facebook` | footer |
| LinkedIn URL | `#linkedin` | footer |
| TikTok URL | `#tiktok` | footer |
| KvK | `12345678` | footer-bottom |
| Adres | `150 Old Park Ln` (placeholder) | nog niet ingevuld |

De **echte waarden** moet de developer (Ian) invullen via een Settings-singleton in het CMS of via env vars.

## Wat je NIET doet zonder te vragen

- Geen tech-stack wijzigen (TypeScript + Tailwind + App Router is vast)
- Geen brand-kleuren wijzigen — gebruik exact wat in `docs/DESIGN.md` staat
- Geen content wijzigen (tekst, claims, prijzen) — kopieer letterlijk uit de bron
- Geen extra grote dependencies toevoegen (over 50KB gzipped) zonder reden
- Geen authenticatie of payments toevoegen — alleen content + contactformulier

## Wanneer je vastloopt

- Bron-bestand niet helder → lees het volledige `.html`-bestand en `.css`-sectie
- CMS-keuze nog niet ingevuld → check `docs/CMS.md`, als nog TBD bouw je componenten met **mock-data uit `src/data/mock/*.ts`** en zorg dat de data-shape exact `docs/CONTENT.md` volgt
- Iets klopt visueel niet → check de exacte Tailwind-classes tegen de bron-CSS regel-voor-regel
- Onbekende lib → gebruik wat al in `package.json` zit, voeg niks toe zonder reden

## Status- en voortgangsregels

- Werk per **fase** uit `docs/AANPAK.md`
- Vink afgeronde items af in `docs/CHECKLIST.md` met `[x]`
- Aan het eind van elke fase: stop en geef een korte rapportage aan de gebruiker (max 10 regels) over wat klaar is, wat blokkeert
- Begin geen nieuwe fase zonder dat de vorige op groen staat in CHECKLIST.md
