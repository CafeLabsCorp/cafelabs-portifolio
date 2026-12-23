**[Read in English](DEPLOY.md)**

# Deploy

## Onde roda

- **Hosting**: Vercel.
- **Domínio de produção**: [cafelabs.net](https://cafelabs.net) (site
  institucional da Café Labs).
- **Repositório**: `CafeLabsCorp/cafelabs-portifolio` no GitHub
  (`git remote -v` confirma `origin` apontando para
  `https://github.com/CafeLabsCorp/cafelabs-portifolio.git`).

Não há arquivo `vercel.json` neste repo nem workflow de CI próprio
(`.github/workflows` não existe) — o projeto não define pipeline customizado.
`TODO: confirmar` a configuração exata do projeto no painel da Vercel (build
command, variáveis de ambiente, se houver), já que não é observável a partir
do código-fonte.

## Pipeline (manual, pela CLI da Vercel)

**Push na `main` não publica.** A integração Git parou de disparar em julho de 2026. A produção é publicada na mão (confirmado em 2026-12-23).

Login, uma vez só, com a conta dona do projeto (time `cafe-labs`), separado de um login pessoal da Vercel:

```powershell
npx.cmd vercel@latest login --global-config "$HOME\.vercel-cafe"
```

Depois, na raiz do repo, publique uma cópia **sem a pasta `.git`** (o plano Hobby bloqueia deploy com metadado de autor de commit):

```powershell
git archive --format=tar -o "$env:TEMP\site.tar" HEAD
```
```powershell
$d = "$env:TEMP\site-deploy-$(Get-Date -Format yyyyMMddHHmmss)"; mkdir $d; tar -xf "$env:TEMP\site.tar" -C $d; cd $d
```
```powershell
npx.cmd vercel@latest link --yes --project cafelabs-portifolio --scope cafe-labs --global-config "$HOME\.vercel-cafe"
```
```powershell
npx.cmd vercel@latest --prod --yes --global-config "$HOME\.vercel-cafe"
```

`git archive` só leva o que está commitado, então faça o commit antes. Não há Preview Deployment neste fluxo: confira com `npm run build` e `npm start` antes de publicar.

## Ambientes

Não há separação entre ambiente de staging e produção configurada neste
repo — um único ambiente (produção, `cafelabs.net`), sem arquivo `.env`
versionado (`.env*` está no `.gitignore`) e sem variáveis de ambiente
detectadas no código (`next.config.ts` está vazio, sem `env`/`publicRuntimeConfig`).

## Domínio / DNS

- Domínio raiz `cafelabs.net` aponta para este deploy Vercel.
- Os demais produtos da Café Labs usam subdomínios próprios
  (`dindin.cafelabs.net`, `domo.cafelabs.net`, `forge.cafelabs.net`,
  `mind.cafelabs.net`), cada um com seu próprio deploy/repo — este projeto
  apenas linka para eles a partir do bento grid (`docs/ARQUITETURA.pt-br.md`), não
  os hospeda.
- `TODO: confirmar` detalhes de configuração de DNS (registrador, registros
  exatos) — não são observáveis a partir deste repositório.

## Rollback

Não há mecanismo de rollback customizado neste repo. Em caso de deploy
quebrado, o caminho padrão é usar o painel da Vercel para "promote" um
deployment anterior a produção, ou reverter o commit problemático em `main`
via Git (`git revert`) e publicar de novo.
`TODO: confirmar` se esse é de fato o processo seguido na prática.
