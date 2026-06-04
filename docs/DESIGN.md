# Design tokens & Tailwind config

Dit document is de bron-van-waarheid voor alle design-tokens. Kopieer onderstaande configs letterlijk naar het nieuwe project — alle kleuren, fonts en spacing zijn al gevalideerd tegen de bron-site.

---

## 1. Kleuren

Brand-palette komt uit `../Miza design/styles.css` regel 8–31 (`:root`).

### Monochrome basis
| Token | Hex | Gebruik |
|---|---|---|
| `black` | `#0F0F0F` | Hoofdtekst, donkere achtergronden |
| `graphite` | `#1C1C1C` | Header background, dark sections |
| `steel` | `#4A4A4A` | Secundaire tekst |
| `mist` | `#8A8A8A` | Hint-tekst, eyebrows op dark |
| `hairline` | `#C8C8C8` | Borders |
| `paper` | `#F2F2F2` | Standaard body background |
| `paper-deep` | `#E8E8E8` | Iets diepere paper variant |
| `snow` | `#FFFFFF` | Witte cards, lichte secties |

### Accent — Particulier (groen)
| Token | Hex | Waarvoor |
|---|---|---|
| `accent-yellow` | `#4A7B3F` | Standaard particulier accent (lichte bg) |
| `accent-yellow-soft` | `#DCE8D7` | Soft fill tags |
| `accent-yellow-deep` | `#36592D` | Hover deep |
| `accent-yellow-bright` | `#7FB269` | Op donkere bg, CTA-knoppen |

### Accent — Zakelijk (blauw)
| Token | Hex | Waarvoor |
|---|---|---|
| `accent-graphite` | `#2D5470` | Standaard zakelijk accent |
| `accent-graphite-soft` | `#D3DCE5` | Soft fill tags |
| `accent-graphite-deep` | `#1A3A52` | Hover deep |
| `accent-graphite-bright` | `#6093C2` | Op donkere bg |

### WhatsApp groen
`#25D366` — alleen voor WhatsApp FAB

---

## 2. `tailwind.config.ts` — exacte kopie

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        black: '#0F0F0F',
        graphite: '#1C1C1C',
        steel: '#4A4A4A',
        mist: '#8A8A8A',
        hairline: '#C8C8C8',
        paper: {
          DEFAULT: '#F2F2F2',
          deep: '#E8E8E8',
        },
        snow: '#FFFFFF',
        'accent-yellow': {
          DEFAULT: '#4A7B3F',
          soft: '#DCE8D7',
          deep: '#36592D',
          bright: '#7FB269',
        },
        'accent-graphite': {
          DEFAULT: '#2D5470',
          soft: '#D3DCE5',
          deep: '#1A3A52',
          bright: '#6093C2',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Display sizes voor headlines (komen niet standaard in Tailwind)
        'display-sm': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-lg': ['4.5rem', { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter: '-0.025em',
        tight: '-0.02em',
        eyebrow: '0.18em',
      },
      borderColor: {
        line: 'rgba(15,15,15,0.08)',
        'line-strong': 'rgba(15,15,15,0.16)',
        'line-on-dark': 'rgba(255,255,255,0.12)',
      },
      maxWidth: {
        container: '1280px',
        narrow: '880px',
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        'sm-pulse': 'sm-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)',    opacity: '0.7' },
          '70%':  { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        'sm-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.3' },
        },
      },
      boxShadow: {
        cta: '0 4px 14px rgba(127, 178, 105, 0.25)',
        'cta-hover': '0 6px 18px rgba(74, 123, 63, 0.35)',
        whatsapp: '0 8px 24px rgba(37, 211, 102, 0.4)',
        'whatsapp-hover': '0 12px 32px rgba(37, 211, 102, 0.5)',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 3. `app/globals.css` — exacte kopie

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-paper text-black antialiased;
    font-family: var(--font-inter), system-ui, -apple-system, sans-serif;
    line-height: 1.5;
  }
  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .animate-marquee, .animate-pulse-ring, .animate-sm-pulse {
      animation: none !important;
    }
  }
}

@layer components {
  /* Fade-up animation utility — applied via IntersectionObserver in client component */
  .fade-up {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  }
  .fade-up.visible {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 4. Font — Inter via next/font

In `app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
```

**Belangrijk:** `lang="nl"` voor screen-readers en SEO.

---

## 5. Typografie-schaal

Komt uit bestaande site, blijft identiek.

| Doel | Tailwind class | Voorbeeld |
|---|---|---|
| H1 hero homepage | `text-display-lg font-medium tracking-tighter` (clamp via utility) | "Bouwen, verbouwen..." |
| H1 subhero | `text-display-md font-medium tracking-tighter` | "Een huis dat past..." |
| H2 sectie | `text-4xl md:text-5xl font-medium tracking-tight leading-[1.1]` | "Vakmanschap, zichtbaar gemaakt." |
| H3 card | `text-xl font-medium tracking-tight` | service card title |
| H4 footer/sidebar | `text-sm font-medium tracking-wider uppercase` | "Particulier" footer col |
| Body | `text-base leading-normal` | default |
| Lead | `text-lg text-steel` | onder hero |
| Eyebrow | `text-xs font-medium tracking-eyebrow uppercase text-mist` | "Voor wie wij werken" |
| Small | `text-sm text-steel` | meta info |

---

## 6. Spacing & layout

Tailwind defaults zijn voldoende. Gebruik:

- Container: `max-w-container mx-auto px-8` (1280px max, 32px gutter)
- Container narrow: `max-w-narrow mx-auto px-8`
- Section padding: `py-24 md:py-32` voor standaard secties
- Section padding compact: `py-16 md:py-20`
- Gap tussen cards: `gap-6 md:gap-8` (24/32px)

Op mobile (< 768): `px-5` voor de container gutter.

---

## 7. Motion

| Effect | Duration | Easing | Tailwind |
|---|---|---|---|
| Hover fade | 150ms | ease | `transition-colors duration-150` |
| Hover lift | 200ms | ease | `transition-transform duration-200 hover:-translate-y-0.5` |
| Card transform | 300ms | ease | `transition-transform duration-300` |
| Carousel slide | 600ms | cubic-bezier(0.65,0,0.35,1) | custom inline class |
| Fade-in scroll | 600ms | ease-out | via fade-up component |
| Marquee loop | 48s | linear infinite | `animate-marquee` |
| WhatsApp pulse | 2.4s | ease-out infinite | `animate-pulse-ring` |
| Image crossfade (showcase) | 600ms | ease | `transition-opacity duration-600` |

**Niet** versnellen of versieren — de bouwkundige toon vraagt om rust, niet om snelheid.

---

## 8. Responsive breakpoints

Volg Tailwind defaults:

| Breakpoint | px | Bron-equivalent |
|---|---|---|
| (default) | 0+ | Mobile-first base |
| `sm:` | 640+ | (niet veel gebruikt in bron) |
| `md:` | 768+ | Bron `≤ 767px` mobile boundary |
| `lg:` | 1024+ | Bron `≤ 1023px` tablet boundary |
| `xl:` | 1280+ | Bron desktop |

Bron-site definieerde 3 breakpoints (767, 1023, 540). Bij migratie: gebruik `md` voor 767, `lg` voor 1023, `max-[540px]` of `sm` waar 540px nodig is.

---

## 9. Border-radius schaal

| Token | Pixels | Gebruik |
|---|---|---|
| `rounded` | 4px | Tags, small buttons |
| `rounded-md` | 6px | Standaard buttons |
| `rounded-lg` | 8px | Form inputs, kleine cards |
| `rounded-xl` | 12px | Cards |
| `rounded-2xl` | 16px | Grote cards, testimonials |
| `rounded-full` | 50% | Avatars, FAB, dots |

---

## 10. Wat NIET wijzigen

- Geen extra shadow-tokens toevoegen — gebruik wat hier staat
- Geen extra kleur-shades genereren — de 4-stap accent-yellow/graphite is bewust gekozen
- Geen `serif` font introduceren — alleen Inter
- Geen radial gradients in hero zonder de specifieke kleur-tints uit de bron (zie `subhero .hero-bg` in `styles.css`)
