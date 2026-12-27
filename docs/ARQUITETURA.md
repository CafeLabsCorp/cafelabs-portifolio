**[Leia em Português](ARQUITETURA.pt-br.md)**

# Architecture

Café Labs institutional website. Next.js App Router with locale-prefixed routing
(`/pt`, `/en`) via `next-intl`, statically generated, no backend and no data
persistence. One page per locale; the header links are anchors on that page.

## Layers

```
src/proxy.ts                  next-intl middleware: resolves the locale
src/i18n/                     routing, request (loads messages/{locale}.json), navigation
src/app/[locale]/layout.tsx   fonts, metadata/Open Graph, providers, Header, Footer, Analytics
src/app/[locale]/page.tsx     Hero, Manifesto, BentoGrid, Setores + <Figures />
src/app/[locale]/globals.css  all the styling (plain CSS, design tokens in :root / .dark)
src/components/layout/        one section each
src/components/ui/            logo, theme toggle, language switcher, Gmail icon, figures loader
src/lib/figures.js            block figures (three.js)
src/lib/figure-marks.ts       source SVGs sampled into blocks
src/lib/liquid.js             contact liquid (2D canvas)
messages/                     en.json / pt.json, every UI string
```

Hero, Manifesto, BentoGrid and Setores are server components. Header, Footer,
the two switchers and `Figures` are client components.

## Figures (`src/lib/figures.js`)

Each `<canvas data-f="name">` in the page is one figure. A single off-screen
WebGL renderer draws them all and copies the result into each canvas.
`components/ui/figures.tsx` loads the module with a dynamic import after the
text is on screen, and calls the returned cleanup on unmount (language switch):
listeners, observers, `requestAnimationFrame` and the WebGL context are
released. With reduced motion the figures render already assembled. Without
WebGL (or if the chunk fails) `body.sem3d` hides the figure areas. A single
figure that fails only hides its own area. With `?debug` in the URL the page
prints on screen what loaded and what failed (`lib/debug.js`).
Automatic quality: if animation frames are slow (median of 30 above 38 ms), the
page draws without shadows at 1x resolution until reload.

## Contact liquid (`src/lib/liquid.js`)

Mounted by `footer.tsx` over the pinned contact screen. With reduced motion it
is a static level. The footer only starts hidden when the script is running.

## Lab products (`bento-grid.tsx`)

To add a product: add `<product>Description` and `<product>Status` to **both**
message files; add an entry to the `products` array (`figure`, `link`, ...);
add the source SVG to `MARKS` in `figure-marks.ts` (key = `figure`) and a
builder with the same name to `F` in `figures.js`. The link points to the
product's own landing page or repo.

## Internationalization

Locales `pt` (default) and `en` (`src/i18n/routing.ts`). Title, description and
Open Graph come from the `Metadata` namespace. Pages call `setRequestLocale`, so
both locales are pre-rendered.

## Integration surface

Only Vercel Analytics (`<Analytics />` in the layout; no configuration, silent
outside Vercel). Everything else is an outbound link: product sites, `mailto:`
or Gmail compose, and the clipboard for "copy email".
