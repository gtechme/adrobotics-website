# Local setup

## What you need

- **Node 22.23.5 or newer.** Payload refuses older versions.
- **pnpm 11.**
- **Python 3**, only for one database helper script.

Nothing else: the database is a local file and uploads go to a local folder.

On the original development machine the system Node was older, so a second one was installed with Homebrew (`brew install node@22`) and put first on the path for this project only:

```
export PATH=/opt/homebrew/opt/node@22/bin:$PATH
```

If your Node is already new enough, skip that line.

## First run

```
git clone https://github.com/gtechme/adrobotics-website.git
cd adrobotics-website
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET to any long random string
pnpm seed                   # loads the site's content and media into a new local database
pnpm dev -p 4390
```

- Site: http://localhost:4390
- Admin: http://localhost:4390/admin. The first visit asks you to create the first user.
- Documentation: http://localhost:4390/docs (after signing in)

`pnpm seed` creates `adr.db` and the `media/` folder. It refuses to run if content already exists. `pnpm seed:replace` deletes the content and loads the seed again, keeping users and enquiries; see [Deployment](deployment.md#replacing-the-content-with-the-seed) before using it anywhere but locally.

## Environment variables

| Variable | Local | Production | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | `file:./adr.db` | not set | The local SQLite file |
| `PAYLOAD_SECRET` | any long random string | a different long random string | Signs login sessions |
| `SITE_URL` | `http://localhost:4390` | the public address | Links in emails |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | **leave empty** | set by Vercel | The production database |
| `BLOB_READ_WRITE_TOKEN` | leave empty | set in Vercel | Production uploads |
| `GRAPH_TENANT_ID`, `GRAPH_CLIENT_ID`, `MAIL_FROM` | leave empty | when supplied | Enquiry emails |
| `GRAPH_CERT_PRIVATE_KEY`, `GRAPH_CERT_THUMBPRINT` | leave empty | set by hand | Certificate for email (or `GRAPH_CLIENT_SECRET` instead) |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | leave empty | set by hand | The form's CAPTCHA. Empty means no CAPTCHA. |
| `CONTACT_ALLOW_PERSONAL_EMAIL` | leave empty | `1` for now | `1` lets the form take personal addresses |
| `ENQUIRY_RECIPIENT_DOMAINS` | leave empty | set by hand | Limits who can receive enquiries |
| `COMING_SOON_HOSTS`, `COMING_SOON` | leave empty | set by hand | Show visitors the coming soon page instead of the site: on the listed domains, or with `COMING_SOON=1` everywhere |
| `SITE_PASSWORD` | leave empty (or a test value to try the page) | Staging only, set by hand; **never on Production** | A shared password in front of the whole site. See [Staging password](deployment.md#staging-password). |
| `SKIP_LOADER` | `1` if you want | never set | Local only: switches the opening loader off, so a reload shows the page at once. Ignored in production. |
| `MAIL_FROM_NAME` | optional | optional | Display name on emails |

**Never put the production Turso values in your local `.env`.** With them set, your dev server talks to the production database.

When the email variables are empty, emails are written to the server log instead of being sent.

## Commands

| Task | Command |
| --- | --- |
| Dev server | `pnpm dev -p 4390` |
| Production build (as Vercel runs it) | `pnpm run build:production` |
| Build only | `pnpm build` |
| Lint | `pnpm lint` |
| Type-check | `pnpm exec tsc --noEmit` |
| Regenerate `src/payload-types.ts` after a schema change | `pnpm generate:types` |
| Regenerate the admin import map after adding an admin component | `pnpm generate:importmap` |
| Create a migration after a schema change | `pnpm migrate:create <name>` |
| Seed an empty database | `pnpm seed` |
| Replace the content with the seed (keeps users and enquiries) | `pnpm seed:replace` |
| The same on Staging or Production (asks for that environment's values) | `pnpm seed:remote` |
| Integration tests | `pnpm test:int` |
| One test file | `pnpm exec vitest run --config ./vitest.config.mts tests/int/graph-mail.int.spec.ts` |
| End-to-end tests | `pnpm test:e2e` |
| Run a one-off script against Payload | `pnpm payload run path/to/script.ts` |

Notes:

- A script run with `payload run` must `await` its work at the top level. The runner exits as soon as the file has been imported.
- pnpm 11 reads build approvals from `pnpm-workspace.yaml` (`allowBuilds`), not from `package.json`.
- Do not name a script `ci` or `deploy`. Those are built-in pnpm commands, so `pnpm ci` does a clean install and never runs the script.
- Next.js writes `AGENTS.md` when the dev server starts. It notes that this Next.js version differs from older ones and points at the bundled docs in `node_modules/next/dist/docs/`.

## Starting again from scratch

```
rm -f adr.db && rm -rf media
pnpm seed
```

## The original static pages

The static demo this site was converted from (`index.html`, `about.html` and a root `assets/` folder) is not in the repository. If you have a copy, put it at the repository root (it is ignored by git) and serve it for side-by-side comparison:

```
python3 -m http.server 4391 --bind 127.0.0.1
```

Do not edit those files to change the site. The live copies of the CSS and scripts are in `public/assets`.
