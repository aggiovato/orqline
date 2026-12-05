# Orqline

The developer control plane: a personal Kanban, a local runner that executes cards with Claude
Code, and delivery evidence from GitHub. Angular 22 PWA + Hono on Cloudflare Workers + D1.

## Start here

1. Read this file, `git status` and `git log --oneline -15`. Keep previous work.
2. The product and engineering plan is `docs/orqline-master-plan.md` (Spanish, **local only**,
   gitignored like all of `docs/`); the domain model is `docs/modelo-dominio.md`. They may be
   missing in another clone; then work from this file and `PRODUCT.md`. Never commit them or copy
   long passages into versioned files. The roadmap is the plan's §18. Phase 0 is next.
3. `PRODUCT.md` holds users, purpose, constraints and principles (written with impeccable).
   `DESIGN.md` will record the visual system. Use the impeccable skill for every visual decision;
   its working files in `.impeccable/` are local only.

## Workspace

pnpm 12 monorepo (`corepack enable pnpm`), Node 24.

- `apps/web`: Angular 22 SPA, Tailwind v4 with the Graphite & Signal tokens in `src/styles.css`,
  i18n in `src/app/core/i18n` (typed `Messages`, `es.ts` and `en.ts`, one lazy chunk per language).
- `apps/api`: Hono on a Worker; serves `/api/*` and the web build as static assets (`wrangler.jsonc`).
- `packages/contracts`: Zod schemas shared by web and API. Import `* as z from 'zod/mini'` so the
  web bundle stays small.
- Create other packages when their phase arrives (plan §11.3); no empty directories.

Commands: `pnpm dev:api` (Worker on :8787) with `pnpm dev:web` (proxies `/api`), `pnpm check`
(format, lint, typecheck, tests, build: the same as CI).

## Language

- Code, identifiers, comments, test names, commit messages and `.claude/` are in English.
- Local documents in `docs/` are in Spanish.
- The UI ships in Spanish and English from the start: one typed message contract, one file per
  language, no user-facing string in templates or code; the language follows the browser until
  the user picks one.

## Git

- Remote `git@github-aggiovato:aggiovato/orqline.git` (SSH alias for the **aggiovato** key),
  local identity `Aggiovato <aggiovato@gmail.com>`. Never use the global (work) identity.
- Conventional Commits, header only: `type(scope): summary`, lowercase, imperative, no body, no
  `Co-Authored-By` trailer, at most 100 characters.
- Commit or push only when asked.
