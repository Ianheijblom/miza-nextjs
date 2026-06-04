# Miza Group — Next.js migratie-pakket

Dit is een complete set planning-documenten waarmee een Claude Code agent autonoom de huidige statische HTML-site (`../`) kan migreren naar een Next.js + TypeScript + Tailwind project met headless CMS.

## Hoe gebruik je dit pakket

1. **Start een nieuw Next.js project** in een eigen folder (apart van de huidige `Miza design/` folder):
   ```bash
   npx create-next-app@latest miza-nextjs --typescript --tailwind --app --eslint
   cd miza-nextjs
   ```

2. **Kopieer de inhoud van deze `nextjs-migration/` folder** naar de root van je nieuwe Next.js project:
   - `CLAUDE.md` → project root
   - `docs/*.md` → `docs/` folder in project root

3. **Open het project in Claude Code:**
   ```bash
   cd miza-nextjs
   claude
   ```
   Claude Code leest automatisch `CLAUDE.md` en daarmee de rest van de documenten.

4. **Geef de agent een startopdracht:**
   > "Lees CLAUDE.md en docs/AANPAK.md. Begin met fase 1 van de migratie. Werk per fase en vink af in docs/CHECKLIST.md zodra een onderdeel klaar is. Stel alleen vragen als iets in de docs ontbreekt."

## Wat zit erin

| Bestand | Waarvoor |
|---|---|
| `CLAUDE.md` | **Entry point** — invariants, conventies, doc-index. De agent leest dit altijd eerst. |
| `docs/AANPAK.md` | Plan van aanpak in 6 fasen met checkpoints |
| `docs/DESIGN.md` | Design tokens (kleur, typografie, spacing, motion) → Tailwind config |
| `docs/STRUCTURE.md` | Folder layout en App Router routing |
| `docs/COMPONENTS.md` | Alle componenten met props-spec en bron-CSS |
| `docs/CONTENT.md` | Data model per pagina (CMS-agnostisch) |
| `docs/CMS.md` | **TBD** — top-3 CMS-opties + invulblok (na dev-overleg) |
| `docs/SEO.md` | Meta, schema.org, sitemap, robots |
| `docs/DEPLOYMENT.md` | Vercel, env vars, DNS |
| `docs/CHECKLIST.md` | Pagina-voor-pagina migratiestatus |

## Bron-codebase

De huidige statische site staat in de parent folder. Alle bestanden zijn werkende referentie — de agent kan elk pad daar lezen om de exacte HTML/CSS/JS over te zetten. De belangrijkste referenties:

- `index.html` — homepage met marquee, carousel, showcase, SM-feed
- `particulier.html` — service-showcase met fotowissel
- `project-detail.html` — voor/na slider, projectfeiten sidebar
- `aannemer-rotterdam.html` — stadspagina template (SEO-blueprint)
- `styles.css` — alle styling (~2700 regels, design tokens in `:root`)
- `scripts.js` — carousel, voor/na, showcase, fade-in, count-up logica

## Aanpak voor jou en de developer

1. Lees `CLAUDE.md` om scope en invariants te kennen
2. Vul `docs/CMS.md` in zodra het CMS gekozen is (na dev-overleg)
3. Vul placeholders in `CLAUDE.md` in: echte telefoon, e-mail, WhatsApp-nummer, social URLs, KvK
4. Start Claude Code in het nieuwe project en laat de agent werken volgens `AANPAK.md`
5. Doe code-review per fase voordat de volgende fase begint

## Tijdsinschatting

| Fase | Geschatte duur (agent-werk + jouw review) |
|---|---|
| 1. Setup, tokens, base styles | 1–2 uur |
| 2. Layout & shared componenten | 4–6 uur |
| 3. Statische pagina's hardcoded migreren | 4–6 uur |
| 4. CMS integratie + schemas | 4–8 uur |
| 5. Dynamische routes + content overzetten | 3–5 uur |
| 6. SEO, performance, deploy | 2–3 uur |

**Totaal: 18–30 uur agent-werk + jouw review-tijd.**
