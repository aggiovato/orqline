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
