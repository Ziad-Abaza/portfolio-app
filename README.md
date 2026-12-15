# Ziad Hassan — Portfolio

Personal portfolio and case-study site for **Ziad Hassan**, Software Engineer.
Fully bilingual (English + Arabic with RTL), light/dark themed, and
content-driven — every project is a YAML file, not code.

**Live:** [ziadhassan-dev.vercel.app](https://ziadhassan-dev.vercel.app)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-black?logo=vercel)

## Features

- **Bilingual EN + AR** — full RTL/LTR support, per-locale routes (`/en`, `/ar`)
- **Light / dark theme** — follows system preference, persisted to localStorage
- **Content Collections** — add or edit a project by writing YAML, never touching code
- **Case studies** — each project ships a full breakdown (problem, decisions, trade-offs, gallery)
- **Layer taxonomy** — projects tagged by stack layer: `database · backend · api · interface`
- **Optimized images** — responsive `srcset` + WebP via `astro:assets`
- **SEO** — sitemap, Open Graph / Twitter cards, canonical URLs, JSON-LD
- **Static output** — zero server code; deploys to any static host

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7 (static output) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 + custom design tokens |
| Content | Astro Content Collections — YAML + Zod schemas |
| i18n | Custom `en.json` / `ar.json` message catalog |
| Hosting | Vercel |

## Getting started

Requires **Node.js 20+** (developed on Node 24 — see `.nvmrc`).

```bash
npm ci            # install dependencies
npm run dev       # dev server at http://localhost:4321
npm run build     # production build → dist/
npm run preview   # preview the production build
npm run check     # type-check + content validation (astro check)
```

## Project structure

```
src/
├── data/
│   ├── projects/<slug>.yaml        # case studies (English)
│   ├── ar/projects/<slug>.yaml     # case studies (Arabic)
│   ├── site.json                   # site-wide config (contact, socials)
│   └── experience.json             # experience data
├── i18n/en.json · ar.json          # UI copy (verbatim strings)
├── content.config.ts               # Zod schemas — the contract for all data
├── pages/[locale]/                 # /en and /ar routes
├── components/                     # .astro UI components
├── styles/tokens.css               # design tokens (light + dark)
└── lib/                            # content + image helpers
public/                             # static assets (og images, cv, favicon)
```

## Authoring content

- **New project:** create `src/data/projects/<slug>.yaml` and its Arabic twin
  `src/data/ar/projects/<slug>.yaml`. The Zod schema in `src/content.config.ts`
  defines every field — `npm run check` validates against it.
- **UI strings:** edit `src/i18n/en.json` / `src/i18n/ar.json`.
- **Design spec:** `docs/data-preparation.md` documents the data contract
  field-by-field; `.agents/design/Portfolio.figcraft` is the UI design file.

## Deployment

Deployed on **Vercel** (project `ziadhassan-dev`, static output):

```bash
vercel deploy --prod
```

To enable push-to-deploy, connect `Ziad-Abaza/portfolio-app` in the Vercel
dashboard (Project → Settings → Git).

## For AI agents

This repo carries a persistent agent knowledge base — see `AGENTS.md`, which
points to `.agents/README.md`. Any AI assistant should boot from there.

## License

[MIT](LICENSE) © Ziad Hassan
