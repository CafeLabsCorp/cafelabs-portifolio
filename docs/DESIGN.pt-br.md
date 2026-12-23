**[Read in English](DESIGN.md)**

# Design: identidade visual da Café Labs

Todo o estilo é CSS puro em `src/app/[locale]/globals.css`. A troca de tema usa
`next-themes` (classe `.dark` no `<html>`).

## Cores

| Variável | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `--bg` | `#FFFBF7` | `#161414` | fundo |
| `--fg` | `#231F20` | `#F5EFEB` | texto |
| `--mut` | `#6B6360` | `#A39A94` | texto secundário |
| `--claro` / `--medio` / `--escuro` | `#FF9A2E` / `#FF5411` / `#D93A00` | iguais | laranjas da marca (figuras, líquido, destaques) |
| `--verde` | `#00E699` | igual | ponto de status (`--ok` é a versão legível em texto) |

A seção do manifesto continua escura no tema claro.

## Tipografia

Café Labs Impulso (títulos, hospedada em `src/fonts`, OFL), Inter (corpo) e Fira
Code (selos e tags), todas via `next/font`.

## Forma e elementos

- Cantos "em folha" assimétricos tirados das letras da Impulso (dois grandes,
  dois pequenos); no hover os botões invertem quais são os grandes.
- Cada seção é uma folha encaixada sobre a anterior.
- As figuras são montadas em quadradinhos com os mesmos cantos, amostradas da
  marca de cada produto; a tela de contato se enche com o líquido da marca.

## Logo

Imagotipo horizontal (jarra oficial + "Café Labs" na Impulso em curvas) em
`src/components/ui/cafe-labs-logo.tsx`; 18px de altura (16px até 700px). Os
favicons são `public/logo_light.svg` / `logo_dark.svg`.

## Movimento e acessibilidade

Com `prefers-reduced-motion`, animações e transições CSS desligam, as figuras
aparecem montadas e o líquido fica parado. Os canvas são decorativos
(`aria-hidden`); toda informação está no texto.
