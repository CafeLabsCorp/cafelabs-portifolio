**[Leia em Português](README.pt-br.md)**

<div align="center">
  <img src="./public/logo_dark.svg" alt="Café Labs Logo" width="120" />

  # Café Labs — Portfolio

  **Café Labs' institutional website**

  Filtering the noise, extracting the pure technology, and accelerating your product's validation.
</div>

---

## About the project

This repository is the institutional website for **Café Labs**, published at
[cafelabs.net](https://cafelabs.net). It's the company's landing page (not a
specific product's): it presents Café Labs' manifesto/methodology ("Test.
Build. Validate.") and lists every product in the ecosystem (Domo, Dindin,
Forge Skill Library, mind) as cards in a bento grid, in the "O Laboratório"
block, each one linking to that product's own landing/site.

For anyone who wants to understand the business behind the code, see
[docs/ARQUITETURA.md](docs/ARQUITETURA.md) for the technical structure.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19 |
| Styling | Plain CSS |
| 3D / motion | three.js, canvas 2D |
| Light/dark theme | `next-themes` |
| Internationalization | `next-intl` (locales: `pt` default, `en`) |
| Deploy | Vercel |

## Prerequisites

- Node.js 20+ (tested with v20.20.1)
- npm

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to
`/pt` (default locale); switch to `/en` from the language button in the
header, or open [http://localhost:3000/en](http://localhost:3000/en)
directly.

Other available scripts (`package.json`):

- `npm run build` — production build.
- `npm run start` — serves the production build.
- `npm run lint` — ESLint (`eslint-config-next`, core-web-vitals + TypeScript).

## Configuration

This project needs no environment variables or config files to run locally.
`next.config.ts` is a stock, empty Next.js config, there's no `.env`/
`.env.example` committed (`.env*` is gitignored), and there's no
`process.env` read anywhere in `src`. The one external integration, [Vercel
Analytics](https://vercel.com/docs/analytics) (`@vercel/analytics`, wired in
`src/app/[locale]/layout.tsx`), needs no API key or config either — it
activates automatically once the project is deployed on Vercel and is a
silent no-op when run locally. See
[docs/ARQUITETURA.md § Integration surface](docs/ARQUITETURA.md#integration-surface)
for how it's wired.

## Tests

There is no automated test suite in this repository (no `*.test.*`/
`*.spec.*` files, no test runner in `package.json`). The only automated
check is `npm run lint` (ESLint). `TODO: confirmar` whether a test suite is
planned — until then, verify changes manually with `npm run dev`, checking
both locales (`/pt`, `/en`) and both themes.

## Folder structure

```
src/
  proxy.ts, i18n/        # locale routing and messages loading
  app/[locale]/          # layout, page, globals.css
  components/layout/     # header, hero, manifesto, bento-grid, setores, footer
  components/ui/         # logo, theme toggle, language switcher, figures loader
  lib/                   # block figures (three.js) and contact liquid
  providers/             # theme provider
messages/                # en.json / pt.json
public/                  # favicons
```

## Documentation

- [docs/ARQUITETURA.md](docs/ARQUITETURA.md) — page/component structure, how the bento grid works, and how to add a new product.
- [docs/DESIGN.md](docs/DESIGN.md) — visual identity: palette, typography, tokens.
- [docs/DEPLOY.md](docs/DEPLOY.md) — Vercel deploy, domain.
- [CLAUDE.md](CLAUDE.md) — notes for anyone using an AI agent in this repo.

This project has no backend of its own — it's a static/SSR site with no data
persistence (the "products" listed in the bento grid are external links to
their own repos/deploys).
