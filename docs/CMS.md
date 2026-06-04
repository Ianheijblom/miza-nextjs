# CMS — keuze & integratie

> **Status:** TBD — wordt na overleg tussen Ian en dev ingevuld.

Dit document heeft twee delen:
1. **Beslissingsmatrix** met de drie sterkste opties voor Miza Group
2. **Invulblok** dat de developer vult zodra de keuze is gemaakt

---

## DEEL 1 — Beslissingsmatrix

### Wat we van het CMS verwachten

- Beheerd door **één klant-gebruiker** (Ian / Miza-team), niet door honderden editors
- Content types: Settings, Projects (5–50), KbArticles (10–30), Testimonials (10–20), Cities (4–10), Faqs (~20), Services (8–12)
- Image uploads met variants en automatic optimization
- Rich text voor artikel-bodies
- Nice-to-have: live preview, draft/publish workflow
- Moet **agent-vriendelijk** zijn — Claude Code kan schemas lezen/wijzigen en queries schrijven
- Vercel-deploy compatibel
- Budget: liefst gratis tier of laag betaald (~€10–25/mnd)

### Optie A — Sanity ⭐ (Recommended voor meeste gevallen)

**Pros:**
- Gratis tier ruim (3 users, unlimited content, 100k API requests/mnd)
- Studio op `/studio` route — klant heeft eigen interface zonder eigen server
- Vlotte Next.js-integratie via `next-sanity` package
- GROQ queries zijn typed, agent-vriendelijk
- Image CDN met on-the-fly transforms via `@sanity/image-url`
- Visual preview support
- Schema-code in TypeScript — agent kan schemas direct genereren

**Cons:**
- Studio runt in browser, niet voor offline editing
- GROQ is een eigen query-taal (kleine leercurve)
- Hosted SaaS (geen on-prem optie als dat ooit nodig is)

**Kosten:** Gratis tier voldoende voor jaren. Pro is $99/mnd vanaf 10 users of premium features.

**Wanneer kiezen:**
- Standaard contractor/marketing website met enkele beheerder ✅ (matcht Miza)
- Snelle time-to-launch
- Geen behoefte aan self-hosting

---

### Optie B — Payload CMS

**Pros:**
- Self-hosted in dezelfde Next.js app (monorepo)
- Code-first schemas in TypeScript
- Volledige controle over database (Postgres/Mongo)
- Geen API-rate-limits
- Open source — eigenaarschap van data

**Cons:**
- Vereist eigen database (Postgres/Mongo) → kosten + setup
- Meer ops-werk (backups, migraties)
- Studio is functioneel maar minder gepolijst dan Sanity
- Image hosting moet je zelf regelen (S3, Cloudinary)

**Kosten:** Gratis (self-hosted), maar Postgres-host (Vercel Postgres, Neon, Railway): ~€10–30/mnd. Plus image-storage.

**Wanneer kiezen:**
- Data-soevereiniteit belangrijk (alles in eigen infra)
- Verwachte schaal: 1000+ content items
- Team heeft Postgres/devops-ervaring

---

### Optie C — Markdown/MDX (file-based)

**Pros:**
- Geen externe service, geen DB, geen API-calls
- Versioning gratis via Git
- Snelste build-tijd
- Geen kosten

**Cons:**
- Klant moet via Git/GitHub PRs werken — niet praktisch voor niet-tech klanten
- Geen visual editor, geen image-upload workflow
- Lastig om snel een nieuw projectartikel toe te voegen

**Wanneer kiezen:**
- Klant is comfortable met markdown of laat dev de content beheren
- Site verandert weinig

❌ **Waarschijnlijk niet voor Miza** — Ian wil zelf content kunnen aanpassen.

---

### Vergelijkingstabel

| Criterium | Sanity | Payload | Markdown |
|---|---|---|---|
| Setup-snelheid | ⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| Klant-DX | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐ |
| Developer-DX | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Image-handling | ⭐⭐⭐⭐ | ⭐⭐ (eigen setup) | ⭐⭐ |
| Kosten op schaal | €0 → €99 | €10–30/mnd ops | €0 |
| Agent-vriendelijk | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Live preview | ⭐⭐⭐⭐ | ⭐⭐⭐ | ❌ |
| Vercel-fit | Perfect | Goed (eigen DB nodig) | Perfect |

**Default-aanbeveling:** Sanity — tenzij self-hosting of data-soevereiniteit een harde eis is.

---

## DEEL 2 — Invulblok (na keuze)

> Vul dit blok in zodra de CMS-keuze gemaakt is. Daarna kan de agent fase 4 starten.

### Gekozen CMS
> **CMS:** _[Sanity / Payload / Markdown / anders]_  
> **Reden:** _[korte motivatie]_  
> **Beslist door:** _[Ian + dev-naam]_ op _[datum]_

### Project-info (alleen bij hosted CMS zoals Sanity)
> **Project ID:** _[uit Sanity dashboard]_  
> **Dataset:** _production_ (of `development` voor staging)  
> **API token (read):** zit in `.env.local` als `SANITY_API_READ_TOKEN`  
> **Studio URL:** `/studio` (intern) en/of `studio.mizagroup.nl` (extern)

### Env variabelen (`.env.local`)
```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
SANITY_API_WRITE_TOKEN=    # alleen voor scripts/migrations
NEXT_PUBLIC_SITE_URL=https://mizagroup.nl
```

### Schemas (Sanity TS voorbeeld — pas aan per gekozen CMS)

Locatie: `sanity/schemas/`

```ts
// sanity/schemas/settings.ts
import { defineType, defineField } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],  // geen create/delete (singleton)
  fields: [
    defineField({ name: 'phone', type: 'string', validation: r => r.required() }),
    defineField({ name: 'phoneRaw', type: 'string' }),
    defineField({ name: 'email', type: 'string', validation: r => r.required() }),
    defineField({ name: 'whatsapp', type: 'string', description: 'E.164 zonder + (bv. 31101234567)' }),
    defineField({ name: 'kvk', type: 'string' }),
    defineField({
      name: 'socials',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url' },
        { name: 'facebook', type: 'url' },
        { name: 'linkedin', type: 'url' },
        { name: 'tiktok', type: 'url' },
      ],
    }),
    defineField({
      name: 'trustItems',
      type: 'array',
      of: [{ type: 'object', fields: [{ name: 'label', type: 'string' }] }],
      validation: r => r.length(4),
    }),
  ],
})
```

```ts
// sanity/schemas/project.ts (sketch)
import { defineType, defineField } from 'sanity'

export const project = defineType({
  name: 'project',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({
      name: 'audience',
      type: 'string',
      options: { list: ['particulier', 'zakelijk'] },
    }),
    defineField({ name: 'type', type: 'string' }),
    defineField({ name: 'city', type: 'string' }),
    defineField({ name: 'year', type: 'number' }),
    defineField({ name: 'heroImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'excerpt', type: 'text' }),
    defineField({ name: 'blocks', type: 'array', of: [/* block-type */] }),
    defineField({
      name: 'beforeAfter',
      type: 'object',
      fields: [
        { name: 'beforeImage', type: 'image' },
        { name: 'afterImage', type: 'image' },
      ],
    }),
    defineField({ name: 'gallery', type: 'array', of: [{ type: 'image' }] }),
    defineField({ name: 'facts', type: 'array', of: [{ type: 'object', fields: [
      { name: 'label', type: 'string' }, { name: 'value', type: 'string' }
    ] }] }),
  ],
})
```

> **De agent moet alle schemas conform `CONTENT.md` aanmaken.** Bovenstaande zijn alleen sketches voor de structuur.

### GROQ queries

Locatie: `lib/cms/queries.ts`

```ts
export const SETTINGS_QUERY = `*[_type == "settings"][0]`

export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project"][0...5] | order(year desc) {
    _id, title, slug, audience, type, city, year, excerpt,
    "heroImageUrl": heroImage.asset->url
  }
`

export const PROJECT_BY_SLUG_QUERY = `
  *[_type == "project" && slug.current == $slug][0] {
    ...,
    "beforeImageUrl": beforeAfter.beforeImage.asset->url,
    "afterImageUrl": beforeAfter.afterImage.asset->url
  }
`
```

### Fetchers

Locatie: `lib/cms/fetchers.ts`

```ts
import { client } from './client'
import { SETTINGS_QUERY, FEATURED_PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from './queries'
import type { Settings, Project } from '@/types/cms'

export async function getSettings(): Promise<Settings> {
  return client.fetch(SETTINGS_QUERY)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return client.fetch(FEATURED_PROJECTS_QUERY)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return client.fetch(PROJECT_BY_SLUG_QUERY, { slug })
}
```

### Studio config (Sanity)

`sanity/sanity.config.ts`:
```ts
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Miza Group CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
})
```

### Studio route in Next.js

`app/studio/[[...tool]]/page.tsx`:
```tsx
'use client'
import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'
export default function StudioPage() {
  return <NextStudio config={config} />
}
```

### Type-generation

Optioneel: `sanity-codegen` of handmatige `types/cms.ts`. Voor begin: handmatig conform `CONTENT.md` — sluit dichter aan op de bron-shapes.

---

## Belangrijke beslissingen die nog open staan

- [ ] Welk CMS (Sanity vs Payload vs anders)?
- [ ] Locale: alleen NL of ook EN-versie voorzien?
- [ ] Wie krijgt admin-rechten (alleen Ian, of ook content-marketing)?
- [ ] Hosting van images: Sanity CDN, eigen S3, Cloudinary?
- [ ] Live preview wel/niet (extra setup-tijd)?
- [ ] Draft/publish workflow nodig?

Vul deze antwoorden in onder "Invulblok" zodra besloten.
