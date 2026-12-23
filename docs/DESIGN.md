**[Leia em Português](DESIGN.pt-br.md)**

# Design: Café Labs visual identity

All styling is plain CSS in `src/app/[locale]/globals.css`. Theme switching uses
`next-themes` (class `.dark` on `<html>`).

## Colors

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#FFFBF7` | `#161414` | background |
| `--fg` | `#231F20` | `#F5EFEB` | text |
| `--mut` | `#6B6360` | `#A39A94` | secondary text |
| `--claro` / `--medio` / `--escuro` | `#FF9A2E` / `#FF5411` / `#D93A00` | same | brand oranges (figures, liquid, highlights) |
| `--verde` | `#00E699` | same | status dot (`--ok` is the readable text version) |

The manifesto section stays dark in the light theme.

## Typography

Café Labs Impulso (headings, self-hosted in `src/fonts`, OFL), Inter (body) and
Fira Code (badges and tags), all via `next/font`.

## Shape and motifs

- Asymmetric "leaf" corners taken from the Impulso letterforms (two large, two
  small); on hover buttons swap which corners are large.
- Each section is a sheet overlapping the previous one.
- Figures are built from blocks with the same corners, sampled from each
  product's own mark; the contact screen fills with the brand liquid.

## Logo

Horizontal lockup (official jar + "Café Labs" in Impulso outlines) in
`src/components/ui/cafe-labs-logo.tsx`; 18px high (16px up to 700px). Favicons
are `public/logo_light.svg` / `logo_dark.svg`.

## Motion and accessibility

With `prefers-reduced-motion` all CSS animations and transitions are off, the
figures appear assembled and the liquid is static. Canvases are decorative
(`aria-hidden`); all information is in the text.
