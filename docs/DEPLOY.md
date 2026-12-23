**[Leia em Português](DEPLOY.pt-br.md)**

# Deploy

## Where it runs

- **Hosting**: Vercel.
- **Production domain**: [cafelabs.net](https://cafelabs.net) (Café Labs'
  institutional site).
- **Repository**: `CafeLabsCorp/cafelabs-portifolio` on GitHub
  (`git remote -v` confirms `origin` pointing to
  `https://github.com/CafeLabsCorp/cafelabs-portifolio.git`).

There's no `vercel.json` file in this repo, nor a CI workflow of its own
(`.github/workflows` doesn't exist) — the project doesn't define a custom
pipeline. `TODO: confirmar` the exact project configuration in the Vercel
dashboard (build command, environment variables, if any), since it's not
observable from the source code.

## Pipeline (manual, via Vercel CLI)

**A push to `main` does not deploy.** The Git integration stopped triggering in July 2026. Production is published by hand (confirmed on 2026-12-23).

One-time login with the account that owns the project (team `cafe-labs`), kept apart from any personal Vercel login:

```powershell
npx.cmd vercel@latest login --global-config "$HOME\.vercel-cafe"
```

Then, from the repo root, deploy a copy **without the `.git` folder** (the Hobby plan blocks deploys that carry commit author metadata):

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

`git archive` only takes committed files, so commit first. There are no Preview Deployments in this flow: check with `npm run build` and `npm start` before publishing.

## Environments

There's no staging/production environment split configured in this repo — a
single environment (production, `cafelabs.net`), no versioned `.env` file
(`.env*` is in `.gitignore`), and no environment variables detected in the
code (`next.config.ts` is empty, with no `env`/`publicRuntimeConfig`).

## Domain / DNS

- The root domain `cafelabs.net` points to this Vercel deploy.
- Other Café Labs products use their own subdomains
  (`dindin.cafelabs.net`, `domo.cafelabs.net`, `forge.cafelabs.net`,
  `mind.cafelabs.net`), each with its own deploy/repo — this project only
  links to them from the bento grid (`docs/ARQUITETURA.md`), it doesn't host
  them.
- `TODO: confirmar` DNS configuration details (registrar, exact records) —
  not observable from this repository.

## Rollback

There's no custom rollback mechanism in this repo. If a deploy breaks, the
standard path is to use the Vercel dashboard to "promote" a previous
deployment to production, or revert the problematic commit on `main` via
Git (`git revert`) and deploy again.
`TODO: confirmar` whether this is actually the process followed in practice.
