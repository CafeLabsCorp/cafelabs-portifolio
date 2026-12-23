**[Read in English](README.md)**

<div align="center">
  <img src="./public/logo_dark.svg" alt="Café Labs Logo" width="120" />

  # Café Labs — Portifólio

  **Site institucional da Café Labs**

  Filtrando o ruído, extraindo a tecnologia pura e acelerando a validação do seu produto.
</div>

---

## Sobre o projeto

Este repositório é o site institucional da **Café Labs**, publicado em
[cafelabs.net](https://cafelabs.net). É a landing da empresa (não de um produto
específico): apresenta o manifesto/metodologia da Café Labs ("Testar.
Construir. Validar.") e lista, no bloco "O Laboratório", todos os produtos do
ecossistema (Domo, Dindin, Forge Skill Library, mind) como cards num bento
grid, cada um linkando para a landing/site próprio daquele produto.

Para quem quer entender o negócio por trás do código, veja
[docs/ARQUITETURA.pt-br.md](docs/ARQUITETURA.pt-br.md) para a estrutura técnica.

## Tech stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript |
| UI | React 19 |
| Estilo | CSS puro |
| 3D / movimento | three.js, canvas 2D |
| Tema claro/escuro | `next-themes` |
| Internacionalização | `next-intl` (idiomas: `pt` padrão, `en`) |
| Deploy | Vercel |

## Pré-requisitos

- Node.js 20+ (testado com v20.20.1)
- npm

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000) — redireciona pra
`/pt` (idioma padrão); troque pra `/en` pelo botão de idioma no header, ou
abra [http://localhost:3000/en](http://localhost:3000/en) direto.

Outros scripts disponíveis (`package.json`):

- `npm run build` — build de produção.
- `npm run start` — serve o build de produção.
- `npm run lint` — ESLint (`eslint-config-next`, core-web-vitals + TypeScript).

## Configuração

Este projeto não precisa de variáveis de ambiente nem arquivos de config pra
rodar localmente. `next.config.ts` é uma config padrão do Next.js, vazia; não
há `.env`/`.env.example` commitado (`.env*` está no gitignore); e não existe
nenhuma leitura de `process.env` em `src`. A única integração externa, o
[Vercel Analytics](https://vercel.com/docs/analytics) (`@vercel/analytics`,
plugado em `src/app/[locale]/layout.tsx`), também não precisa de API key nem
config — ativa automaticamente quando o projeto está deployado na Vercel e
não faz nada (silenciosamente) quando rodado localmente. Ver
[docs/ARQUITETURA.pt-br.md § Superfície de integração](docs/ARQUITETURA.pt-br.md#superfície-de-integração)
para como está plugado.

## Testes

Não há suíte de testes automatizada neste repositório (nenhum arquivo
`*.test.*`/`*.spec.*`, nenhum test runner em `package.json`). A única
checagem automatizada é `npm run lint` (ESLint). `TODO: confirmar` se há
plano de adicionar testes — até lá, verifique mudanças manualmente com
`npm run dev`, conferindo os dois idiomas (`/pt`, `/en`) e os dois temas.

## Estrutura de pastas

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

## Documentação

- [docs/ARQUITETURA.pt-br.md](docs/ARQUITETURA.pt-br.md) — estrutura de páginas/componentes, como o bento grid funciona e como adicionar um novo produto.
- [docs/DESIGN.pt-br.md](docs/DESIGN.pt-br.md) — identidade visual: paleta, tipografia, tokens.
- [docs/DEPLOY.pt-br.md](docs/DEPLOY.pt-br.md) — deploy na Vercel, domínio.
- [CLAUDE.md](CLAUDE.md) — notas para quem usa um agente de IA neste repo.

Este projeto não tem backend próprio — é um site estático/SSR sem persistência
de dados (os "produtos" listados no bento grid são links externos para seus
próprios repos/deploys).
