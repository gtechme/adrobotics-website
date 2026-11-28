# CLAUDE.md

Guidance for AI coding assistants working in this repository. It is short on purpose: the project's documentation is in `docs/` and is the source of truth. Read it before changing anything.

## Read first

| For | Read |
| --- | --- |
| What the project is, open items, decisions and why | `docs/developer/handover.md` |
| How it fits together, folders, routes, access | `docs/developer/architecture.md` |
| Running it, commands, environment variables | `docs/developer/setup.md` |
| Pages, blocks, collections, admin conventions | `docs/developer/content-model.md` |
| Markup, CSS, scripts, loader, preview, design rules | `docs/developer/frontend.md` |
| The form and email | `docs/developer/contact-form.md` |
| Vercel, Turso, Blob, migrations | `docs/developer/deployment.md` |
| How to work here: docs, commits, checks | `docs/developer/contributing.md` |
| Known problems and fixes | `docs/developer/troubleshooting.md` |
| What editors are told | `docs/user-guide/` |
| What the client agreed, round by round | `CHANGELOG.md` |

## Rules that always apply

1. **Documentation moves with the code.** Every change updates the matching page in `docs/` in the same commit: developer docs for how it works, the user guide (and its screenshot, if the screen looks different) for how an editor uses it, `handover.md` for decisions and open items, `troubleshooting.md` for a problem solved. The table of which page covers what is in `docs/developer/contributing.md`. A change is not finished until its docs are. Do not put project knowledge in this file or in any memory outside the repository; put it in `docs/`.
2. **Commit messages:** start with a gitmoji (✨ feature, 🐛 fix, 📝 docs, 💄 styles, ♻️ refactor, 🗃️ database, 🔧 config, 🚀 deploy, 🔒️ security, ✅ tests), then a short imperative summary. **No `Co-Authored-By`, session links or any tool attribution lines.** Commit or push only when asked; every push to `main` deploys to production.
3. **Never commit secrets.** `.env`, `adr.db`, `media/` and all tokens stay out of git. Never put the production Turso values in a local `.env`.
4. **Do not break the script-driven front end.** Plain `<a>` links between pages (no `next/link`), no `router.refresh()`, keep class names, ids and structure, and bump `V` in `src/components/Document.tsx` after changing anything in `public/assets`. The reasons are in `docs/developer/frontend.md`.
5. **Editors are not developers.** Every admin field gets a plain-language label and help text; say "video", "Address" and "Link name", not "film" and "slug". See the conventions in `docs/developer/content-model.md`.
6. **Database structure changes need a migration** (`pnpm migrate:create <name>`), and some changes cannot be applied automatically to the local SQLite file. Read "Changing the database structure" in `docs/developer/deployment.md` first.
7. **Copy is client-approved.** Do not reword site copy unless asked. Follow the design rules at the end of `docs/developer/frontend.md`.

## Quick reference

```
export PATH=/opt/homebrew/opt/node@22/bin:$PATH   # only where the system Node is older than 22.23.5
pnpm dev -p 4390               # site at /, admin at /admin, docs at /docs
pnpm lint && pnpm exec tsc --noEmit && pnpm test:int
pnpm generate:types            # after a schema change
pnpm migrate:create <name>     # after a schema change, for production
pnpm run build:production      # what Vercel runs; stop the dev server first
```

- Do not run a `payload run` script while the dev server is applying a schema change.
- Do not name a package script `ci` or `deploy`; pnpm has built-in commands with those names.
- Next.js writes `AGENTS.md` when the dev server starts. It points at the bundled Next.js docs in `node_modules/next/dist/docs/`; read them before using a Next.js API you are unsure of.
- `src/partials/loader.html` and line-length-heavy generated files: do not open or reformat them.

## Agent skills

### Issue tracker

Issues and PRDs live in this repo's GitHub Issues (`gtechme/adrobotics-website`), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root, created when first needed. The project's architecture and decisions are in `docs/developer/`. See `docs/agents/domain.md`.
