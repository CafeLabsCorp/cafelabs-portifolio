**[Read in English](ARQUITETURA.md)**

# Arquitetura

Site institucional da Café Labs. Next.js App Router com rotas por idioma
(`/pt`, `/en`) via `next-intl`, gerado estaticamente, sem backend nem
persistência. Uma página por idioma; os links do cabeçalho são âncoras.

## Camadas

```
src/proxy.ts                  middleware do next-intl: resolve o idioma
src/i18n/                     routing, request (carrega messages/{locale}.json), navigation
src/app/[locale]/layout.tsx   fontes, metadata/Open Graph, providers, Header, Footer, Analytics
src/app/[locale]/page.tsx     Hero, Manifesto, BentoGrid, Setores + <Figures />
src/app/[locale]/globals.css  todo o estilo (CSS puro, tokens em :root / .dark)
src/components/layout/        uma seção por arquivo
src/components/ui/            logo, botão de tema, idioma, ícone do Gmail, carregador das figuras
src/lib/figures.js            figuras em quadradinhos (three.js)
src/lib/figure-marks.ts       SVGs de origem amostrados em blocos
src/lib/liquid.js             líquido do contato (canvas 2D)
messages/                     en.json / pt.json, todo o texto da interface
```

Hero, Manifesto, BentoGrid e Setores são server components. Header, Footer, os
dois botões e `Figures` são client components.

## Figuras (`src/lib/figures.js`)

Cada `<canvas data-f="nome">` é uma figura. Um único renderizador WebGL fora da
tela desenha todas e copia o resultado para cada canvas.
`components/ui/figures.tsx` carrega o módulo por import dinâmico depois do texto
e chama a limpeza ao desmontar (troca de idioma): listeners, observers,
`requestAnimationFrame` e o contexto WebGL são liberados. Com movimento
reduzido as figuras já nascem montadas. Sem WebGL (ou se o pacote falhar),
`body.sem3d` esconde as áreas das figuras. Uma figura que falha sozinha só
esconde a própria área. Com `?debug` no endereço, a página escreve na tela o que
carregou e o que falhou (`lib/debug.js`).
Qualidade automática: se os quadros da animação demoram (mediana de 30 acima de
38 ms), o PC passa a desenhar sem sombra e em resolução 1x até recarregar.

## Líquido do contato (`src/lib/liquid.js`)

Montado pelo `footer.tsx` sobre a tela fixa do contato. Com movimento reduzido é
um nível parado. O rodapé só começa escondido quando o script está rodando.

## Produtos do laboratório (`bento-grid.tsx`)

Para adicionar um produto: criar `<produto>Description` e `<produto>Status` nos
**dois** arquivos de mensagens; adicionar o item no array `products` (`figure`,
`link`, ...); colocar o SVG de origem em `MARKS` (`figure-marks.ts`, chave =
`figure`) e um construtor de mesmo nome em `F` (`figures.js`). O link aponta para
a landing ou o repositório do próprio produto.

## Internacionalização

Idiomas `pt` (padrão) e `en` (`src/i18n/routing.ts`). Título, descrição e Open
Graph vêm do namespace `Metadata`. As páginas chamam `setRequestLocale`, então os
dois idiomas são pré-renderizados.

## Integrações

Só o Vercel Analytics (`<Analytics />` no layout; sem configuração, silencioso
fora da Vercel). O resto são links de saída: sites dos produtos, `mailto:` ou
Gmail, e a área de transferência no "copiar e-mail".
