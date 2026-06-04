# SEO & structured data

Per pagina exact wat ingebouwd moet zijn. Doel: Google rich results, lokale SEO voor stadspagina's, en goede social-shareable cards.

---

## 1. Globale metadata

In `app/layout.tsx` definieer je defaults via Next.js Metadata API:

```ts
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://mizagroup.nl'),
  title: {
    default: 'Miza Group | Aannemer voor renovatie, verbouw en onderhoud',
    template: '%s | Miza Group',
  },
  description: 'Miza Group BV. Aannemer voor renovatie, verbouw en onderhoud in de Randstad. Voor particuliere woningeigenaren én zakelijke opdrachtgevers.',
  applicationName: 'Miza Group',
  authors: [{ name: 'Miza Group BV' }],
  creator: 'Miza Group BV',
  publisher: 'Miza Group BV',
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://mizagroup.nl',
    siteName: 'Miza Group',
    images: ['/og-default.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@mizagroup',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}
```

---

## 2. Per-pagina metadata

Elke `page.tsx` exporteert een `generateMetadata` of static `metadata`:

```ts
// app/projecten/[slug]/page.tsx
import type { Metadata } from 'next'
import { getProjectBySlug } from '@/lib/cms/fetchers'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: 'Project niet gevonden' }

  return {
    title: project.title,
    description: project.excerpt,
    alternates: { canonical: `/projecten/${slug}` },
    openGraph: {
      title: project.title,
      description: project.excerpt,
      images: [{ url: project.heroImage.src, width: 1200, height: 630 }],
      type: 'article',
    },
  }
}
```

### Title-templates per pagina

| Pagina | Title format | Voorbeeld |
|---|---|---|
| `/` | (geen template) | "Miza Group \| Aannemer voor renovatie, verbouw en onderhoud" |
| `/particulier` | `template` | "Voor particuliere opdrachtgevers \| Miza Group" |
| `/zakelijk` | `template` | "Voor zakelijke opdrachtgevers \| Miza Group" |
| `/diensten/aanbouw` | `template` | "Aanbouw \| Miza Group" |
| `/projecten` | `template` | "Projecten \| Miza Group" |
| `/projecten/[slug]` | dynamic | "Aanbouw met glaspui in Utrecht Oost \| Projecten \| Miza Group" |
| `/kennisbank` | `template` | "Kennisbank \| Miza Group" |
| `/kennisbank/[slug]` | dynamic | "Wat kost een aanbouw in 2026? \| Kennisbank \| Miza Group" |
| `/aannemer/rotterdam` | dynamic | "Aannemer in Rotterdam \| Renovatie, verbouw en onderhoud \| Miza Group" |

---

## 3. Schema.org JSON-LD

Inject via een server-component die `<script type="application/ld+json">` rendert.

Maak een helper `src/lib/utils/seo.ts`:

```ts
import { settings } from '@/data/settings'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Miza Group BV',
    url: 'https://mizagroup.nl',
    logo: 'https://mizagroup.nl/logo.png',
    telephone: settings.phone,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rotterdam',
      addressRegion: 'Zuid-Holland',
      addressCountry: 'NL',
    },
    sameAs: [
      settings.socials.instagram,
      settings.socials.facebook,
      settings.socials.linkedin,
      settings.socials.tiktok,
    ].filter(Boolean),
    areaServed: { '@type': 'GeoCircle', name: 'Randstad' },
  }
}

export function localBusinessSchema(city: City) {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: `Miza Group — Aannemer ${city.name}`,
    description: city.heroLead,
    url: `https://mizagroup.nl/aannemer/${city.slug}`,
    telephone: settings.phone,
    areaServed: { '@type': 'City', name: city.name },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '9.2',
      reviewCount: '47',
      bestRating: '10',
      worstRating: '1',
    },
  }
}

export function articleSchema(article: KbArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage.src,
    datePublished: article.publishedAt,
    author: article.author
      ? { '@type': 'Person', name: article.author.name }
      : { '@type': 'Organization', name: 'Miza Group' },
    publisher: {
      '@type': 'Organization',
      name: 'Miza Group',
      logo: { '@type': 'ImageObject', url: 'https://mizagroup.nl/logo.png' },
    },
  }
}

export function projectSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: project.title,
    description: project.excerpt,
    image: project.heroImage.src,
    about: project.type,
    locationCreated: { '@type': 'Place', name: project.city },
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function breadcrumbSchema(items: Array<{ label: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `https://mizagroup.nl${item.url}`,
    })),
  }
}
```

En een `<JsonLd>` component:

```tsx
// components/ui/JsonLd.tsx
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(Array.isArray(data) ? data : [data])
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
```

Gebruik in pagina's:
```tsx
import { JsonLd } from '@/components/ui/JsonLd'
import { localBusinessSchema, faqSchema } from '@/lib/utils/seo'

export default async function CityPage({ params }) {
  const city = await getCity(params.stad)
  return (
    <>
      <JsonLd data={[localBusinessSchema(city), faqSchema(city.faqs)]} />
      {/* page content */}
    </>
  )
}
```

### Welke schemas per pagina

| Pagina | Schemas |
|---|---|
| `/` | Organization + Website |
| `/projecten/[slug]` | Article (project) + BreadcrumbList |
| `/kennisbank/[slug]` | Article (KB) + BreadcrumbList |
| `/aannemer/[stad]` | LocalBusiness/GeneralContractor + FAQPage (lokale FAQ's) |
| `/diensten/[slug]` | Service + FAQPage |
| `/over-miza` | Organization (uitgebreid) |
| `/particulier` & `/zakelijk` | FAQPage (als pagina FAQ's bevat) |
| `/contact` | Organization + ContactPage |

---

## 4. `app/sitemap.ts`

```ts
import type { MetadataRoute } from 'next'
import { getAllProjects, getAllKbArticles, getAllCities } from '@/lib/cms/fetchers'

const SITE = 'https://mizagroup.nl'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '', '/particulier', '/zakelijk', '/projecten', '/kennisbank',
    '/over-miza', '/contact', '/diensten/aanbouw', '/diensten/transformatie',
  ].map(path => ({
    url: `${SITE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const projects = await getAllProjects()
  const projectRoutes = projects.map(p => ({
    url: `${SITE}/projecten/${p.slug}`,
    lastModified: new Date(p._updatedAt ?? Date.now()),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  const articles = await getAllKbArticles()
  const articleRoutes = articles.map(a => ({
    url: `${SITE}/kennisbank/${a.slug}`,
    lastModified: new Date(a._updatedAt ?? a.publishedAt),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  const cities = await getAllCities()
  const cityRoutes = cities.map(c => ({
    url: `${SITE}/aannemer/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...projectRoutes, ...articleRoutes, ...cityRoutes]
}
```

---

## 5. `app/robots.ts`

```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/studio/'] },
    ],
    sitemap: 'https://mizagroup.nl/sitemap.xml',
  }
}
```

---

## 6. OG-images

### Static fallback
Plaats `public/og-default.jpg` (1200×630) met logo + payoff.

### Dynamic per page
Gebruik Next.js `opengraph-image.tsx` voor dynamische generation:

```tsx
// app/projecten/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og'
import { getProjectBySlug } from '@/lib/cms/fetchers'

export const runtime = 'edge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function og({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug)
  return new ImageResponse(
    (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        background: '#0F0F0F',
        color: '#F2F2F2',
        padding: 80,
        fontFamily: 'Inter',
      }}>
        <div style={{ fontSize: 24, letterSpacing: 4, opacity: 0.7 }}>
          {project?.audience.toUpperCase()} · {project?.type.toUpperCase()}
        </div>
        <div style={{ fontSize: 64, lineHeight: 1.1, fontWeight: 500 }}>
          {project?.title}
        </div>
        <div style={{ fontSize: 20 }}>mizagroup.nl</div>
      </div>
    ),
    size
  )
}
```

---

## 7. Headers (security + cache)

In `next.config.ts`:

```ts
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
  ]
}
```

---

## 8. Lokale SEO — extra voor stadspagina's

Per stadspagina:
1. ✅ Unique title met "[stad]" keyword
2. ✅ Meta-description met stad + diensten
3. ✅ H1 met "Aannemer in [stad]"
4. ✅ Schema.org `GeneralContractor` met `areaServed`
5. ✅ Lokale FAQ's in `FAQPage` schema
6. ✅ Internal links naar diensten-pagina's
7. ✅ Lokale projecten als rich content
8. ✅ Google Business Profile koppelen (handmatig, buiten code)
9. ✅ NAP (Name/Address/Phone) consistent op alle stadspagina's

---

## 9. Wat de agent NIET zelf moet doen

- Geen `noindex` op productie-pagina's zonder reden
- Geen `nofollow` op interne links
- Geen meta-keywords (deprecated)
- Geen excessive use van H1 (één per pagina)
- Geen alt-text leeg laten — fallback naar `title` of contextuele tekst

---

## 10. Tools om te checken na deploy

- Google Search Console — sitemap submitten, indexering monitoren
- Schema.org validator — `https://validator.schema.org/`
- Lighthouse SEO audit — moet 100 zijn op alle hoofdpagina's
- Open Graph debugger — `https://www.opengraph.xyz/`
