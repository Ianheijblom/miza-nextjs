# Deployment — Vercel

De huidige site draait al op Vercel (zie `../Miza design/vercel.json`). Het nieuwe Next.js project deployen we als nieuw Vercel-project, met de huidige als fallback tot de migratie klaar is.

---

## 1. Pre-deploy checklist

Voordat de agent deploy aanzet:

- [ ] `npm run build` slaagt zonder errors **en** zonder TypeScript warnings
- [ ] `npm run lint` slaagt
- [ ] Geen `console.log` debug-statements in productie-code
- [ ] Alle placeholders vervangen (zie CLAUDE.md sectie "Placeholder-waarden")
- [ ] `.env.example` aanwezig met alle benodigde keys (zonder values)
- [ ] `.env.local` niet gecommit (`.gitignore` checken)
- [ ] Lighthouse-score ≥ 90 op `/`, `/projecten`, `/kennisbank`, `/aannemer/rotterdam`
- [ ] Sitemap renderet correct op `localhost:3000/sitemap.xml`

---

## 2. Environment variabelen

`.env.example`:
```
# CMS (Sanity voorbeeld — pas aan per gekozen CMS)
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
SANITY_API_WRITE_TOKEN=

# Site
NEXT_PUBLIC_SITE_URL=https://mizagroup.nl

# Contact form (Resend of SMTP)
RESEND_API_KEY=
CONTACT_FORM_TO=info@mizagroup.nl
CONTACT_FORM_FROM=noreply@mizagroup.nl
```

In Vercel dashboard → Project Settings → Environment Variables:

| Variable | Type | Waar gezet |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Plain | Production + Preview + Development |
| `NEXT_PUBLIC_SANITY_DATASET` | Plain | Production: `production`, Preview: `development` |
| `SANITY_API_READ_TOKEN` | Secret | Alleen Production + Preview |
| `SANITY_API_WRITE_TOKEN` | Secret | Niet in Vercel — alleen local |
| `NEXT_PUBLIC_SITE_URL` | Plain | Production: live URL, Preview: `https://${VERCEL_URL}` |
| `RESEND_API_KEY` | Secret | Production + Preview |
| `CONTACT_FORM_TO` | Plain | Production |
| `CONTACT_FORM_FROM` | Plain | Production |

---

## 3. `next.config.ts`

```ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      // Verwijder Unsplash na content-migratie naar CMS:
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },

  async redirects() {
    return [
      // Backwards-compat met oude URLs uit statische site:
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/particulier.html', destination: '/particulier', permanent: true },
      { source: '/zakelijk.html', destination: '/zakelijk', permanent: true },
      { source: '/projecten.html', destination: '/projecten', permanent: true },
      { source: '/kennisbank.html', destination: '/kennisbank', permanent: true },
      { source: '/over-miza.html', destination: '/over-miza', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/dienst-aanbouw.html', destination: '/diensten/aanbouw', permanent: true },
      { source: '/dienst-transformatie.html', destination: '/diensten/transformatie', permanent: true },
      { source: '/aannemer-rotterdam.html', destination: '/aannemer/rotterdam', permanent: true },
    ]
  },
}

export default config
```

---

## 4. Vercel project setup

1. **Push code naar GitHub** (nieuw repo, bv. `miza-nextjs`)
2. **Import in Vercel** → Add New Project → selecteer repo
3. **Framework preset:** Next.js (auto-detected)
4. **Root directory:** `./` (default)
5. **Build command:** `next build` (default)
6. **Output directory:** `.next` (default)
7. **Install command:** `npm install` (default)
8. **Env vars:** zoals in sectie 2 ingevuld
9. **Deploy** — eerste preview-deploy testen
10. **Custom domain:** zodra acceptatie OK is, koppel `mizagroup.nl`

---

## 5. Custom domain & DNS

1. In Vercel → Settings → Domains → Add `mizagroup.nl` en `www.mizagroup.nl`
2. Vercel toont DNS records die ingesteld moeten worden bij de domain-registrar
3. Stel in:
   - A record `@` → `76.76.21.21` (Vercel)
   - CNAME `www` → `cname.vercel-dns.com.`
4. Wacht op DNS-propagatie (kan tot 24u duren, meestal minuten)
5. SSL wordt automatisch geregeld via Let's Encrypt

---

## 6. Contact form — Resend setup

Voorkeur: **Resend** (https://resend.com) — moderne developer-vriendelijke email API, gratis tier 100 emails/dag.

```bash
npm install resend
```

`app/api/contact/route.ts`:
```ts
import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const data = await req.json()
  
  // Validatie
  if (!data.email || !data.naam) {
    return NextResponse.json({ error: 'Naam en e-mail zijn verplicht' }, { status: 400 })
  }

  try {
    await resend.emails.send({
      from: process.env.CONTACT_FORM_FROM!,
      to: process.env.CONTACT_FORM_TO!,
      replyTo: data.email,
      subject: `Nieuwe aanvraag van ${data.naam} — ${data.projectType ?? 'onbekend'}`,
      html: `
        <h2>Nieuwe aanvraag</h2>
        <p><strong>Naam:</strong> ${data.naam}</p>
        <p><strong>E-mail:</strong> ${data.email}</p>
        <p><strong>Telefoon:</strong> ${data.telefoon ?? '—'}</p>
        <p><strong>Plaats:</strong> ${data.plaats ?? '—'}</p>
        <p><strong>Type project:</strong> ${data.projectType ?? '—'}</p>
        <h3>Bericht</h3>
        <p>${data.bericht ?? '—'}</p>
      `,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Verzenden mislukt' }, { status: 500 })
  }
}
```

**Domain verificatie bij Resend:**
1. Voeg `mizagroup.nl` toe in Resend dashboard
2. Voeg de TXT records toe in DNS (SPF, DKIM, DMARC)
3. Wacht op verificatie
4. Daarna mag `noreply@mizagroup.nl` versturen

---

## 7. Preview-deploys workflow

Vercel maakt automatisch een preview-deploy voor **elke PR / branch**:

- `main` branch → productie (mizagroup.nl)
- Feature branches → `https://miza-nextjs-{branch}-{team}.vercel.app`
- Pull requests → preview met comment in PR

**Aanbevolen flow:**
1. Agent werkt op branch `feature/migratie-fase-X`
2. Pusht commits → preview-deploy gegenereerd
3. Ian reviewt preview-URL
4. Bij groen licht: merge naar `main` → productie

---

## 8. Monitoring na launch

- **Vercel Analytics** — gratis tier, real-user metrics (LCP, FID, CLS)
- **Vercel Speed Insights** — ingebouwd via `@vercel/speed-insights`
- **Google Search Console** — sitemap submitten, errors monitoren
- **Sentry** (optioneel, ~$26/mnd) — runtime error tracking

Installatie Speed Insights:
```bash
npm install @vercel/speed-insights
```
```tsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

---

## 9. Rollback-strategie

Vercel houdt automatisch alle deploys. Bij issues:
1. Vercel dashboard → Deployments
2. Selecteer vorige werkende deploy
3. "Promote to Production"

Geen DB-state in dit project (CMS is extern) — dus rollback is veilig.

---

## 10. Migratie cutover-plan (oude site → nieuwe site)

Wanneer alles getest en goedgekeurd:

1. **Pas DNS aan** bij registrar: A-record + CNAME naar nieuwe Vercel project
2. **Oude site uit Vercel verwijderen** (of in "Disabled" zetten als backup)
3. **301-redirects** in nieuwe project zorgen voor URL-continuïteit (zie `next.config.ts`)
4. **Sitemap submitten** in Google Search Console (verwacht 1-4 weken voor volledige re-indexing)
5. **Monitor 404's** in Search Console eerste 2 weken — voeg redirects toe waar nodig
