# Deployment

## Overview

| | |
| --- | --- |
| Host | Vercel, project `adrobotics-website`, team `clarel-gtech` |
| Live address | https://adrobotics.gtechme.info |
| Deploys from | The `main` branch of `gtechme/adrobotics-website`. Every push to `main` deploys to production. |
| Build command | `pnpm run build:production`, set in `vercel.json` |
| Functions region | Mumbai (`bom1`), set in `vercel.json` |
| Database | Turso, `aws-ap-south-1` (Mumbai) |
| Uploads | Vercel Blob, public store `adrobotics-website-media` |

## What the build does

`pnpm run build:production` runs three steps:

1. `payload migrate`: applies any migration in `src/migrations` that the production database has not run yet.
2. `payload generate:importmap`: regenerates the admin's component map.
3. `next build`.

## Environment variables on Vercel

| Variable | Set by | Notes |
| --- | --- | --- |
| `PAYLOAD_SECRET` | By hand | A long random string, different from any local one |
| `SITE_URL` | By hand | The public address, no trailing slash |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | The Turso connection | |
| `BLOB_READ_WRITE_TOKEN` | **By hand** | See the note below |
| `BLOB_STORE_ID`, `BLOB_WEBHOOK_PUBLIC_KEY` | The Blob connection | Not used by the site |
| `GRAPH_TENANT_ID`, `GRAPH_CLIENT_ID`, `MAIL_FROM`, `MAIL_FROM_NAME` | By hand, when supplied | See [Contact form and email](contact-form.md) |
| `GRAPH_CERT_PRIVATE_KEY`, `GRAPH_CERT_THUMBPRINT` | By hand | Certificate authentication for email (preferred) |
| `GRAPH_CLIENT_SECRET` | By hand | Only if a client secret is used instead of a certificate |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | By hand | The contact form's CAPTCHA |
| `COMING_SOON_HOSTS` | By hand | Domains that show the coming soon page, for example `adrobotics.com,www.adrobotics.com`. Other addresses show the site. |
| `COMING_SOON` | By hand | `1` shows the coming soon page on every address. |
| `ENQUIRY_RECIPIENT_DOMAINS` | By hand | Which domains may receive enquiries, for example `adrobotics.com,unifygroup.ai` |

Do not set `DATABASE_URL` on Vercel.

**About `BLOB_READ_WRITE_TOKEN`.** Vercel now connects Blob stores without a token by default, and its dashboard suggests revoking the read-write token. **Do not revoke it.** Payload's Blob adapter (`@payloadcms/storage-vercel-blob` 3.94) only works with the token: it reads the store's identity from it and switches itself off without it. If it is revoked, uploads from the admin stop working.

When connecting the Turso store, **"Create database branch for deployment" must be off for Production**. With it on, every production deployment would get a fresh copy of the database and lose edits and enquiries made on the previous one. It can stay on for Preview.

## Database

The same adapter is used everywhere (`@payloadcms/db-sqlite`). `src/payload.config.ts` picks the connection:

- `TURSO_DATABASE_URL` set → Turso. Automatic schema updates are **off**; the structure changes only through migrations.
- Otherwise → the local file in `DATABASE_URL`, with automatic schema updates in development.

### Changing the database structure

1. Change the collection, global or block.
2. Test it locally. The local database updates itself (but see the warning below).
3. `pnpm generate:types`
4. `pnpm migrate:create <short-name>`. This writes two files into `src/migrations`.
5. Commit them with the change. The next deploy applies the migration before building.

Check the generated migration before committing. SQLite cannot alter a column in place, so some changes are written as "create a new table, copy, drop the old one". Read it and make sure no data is dropped that you want to keep.

### Warning: automatic updates on the local file

Adding fields or tables works. A change that makes Payload **rebuild an existing table** (removing a field, changing `required`, enabling drafts) can stop half way with `index ... already exists`, or wait for a confirmation nobody can give, leaving the local database half updated. For those:

```
# 1. stop the dev server, then keep the old database as the source
mv adr.db adr.old.db

# 2. create an empty database with the new structure
pnpm payload run scripts/touch-db.ts

# 3. copy the content across; it reports anything left behind
python3 scripts/copy-db-content.py adr.old.db adr.db
```

Never run a `payload run` script while the dev server is applying a schema change of its own.

### Running something against production

Pass the production variables for that one command only. Do not put them in `.env`.

```
TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... pnpm payload migrate:status
```

## Uploads

`@payloadcms/storage-vercel-blob` is configured in `src/payload.config.ts`:

- It is on only when `BLOB_READ_WRITE_TOKEN` is set. Locally, uploads are files in `./media`.
- Files are uploaded from the browser straight to Blob (`clientUploads`), because videos exceed Vercel's 4.5 MB request limit.
- Pages link to the files on Blob directly (`disablePayloadAccessControl`), not through a function.
- `alwaysInsertFields` keeps the adapter's two columns in the structure even when it is off, so the local and production databases match.

The store's region is Washington, D.C. It cannot be changed after creation. Visitors get files through Vercel's network, so it mainly affects upload speed from the admin.

## Region

`vercel.json` sets `"regions": ["bom1"]`, so the functions run in Mumbai next to the database. With the default region (Washington) every database call crossed the globe and pages took 3.5 to 4.5 seconds to start arriving. Now it is about 0.25 to 0.6 seconds. If the database ever moves, move the functions with it.

## How production was first set up

For the record, on 2026-11-28:

1. The Turso database was created from the Vercel Marketplace and its structure built with `pnpm payload migrate`.
2. A public Blob store was created. (A first, private one was refused by the upload and replaced.)
3. Content and media were loaded with `pnpm seed`, run once with the Turso and Blob variables set for that command, and with the local `media/` folder moved aside so filenames did not get a `-1` suffix.
4. The repository was imported into Vercel and deployed.

The seed refuses to run again while content exists. Users are not seeded: the first admin user is created at `/admin` on the live site.

## Checking a deployment

```
# which region served the function: the second code should be bom1
curl -sI https://adrobotics.gtechme.info/ | grep -i x-vercel-id

# time to first byte
curl -s -o /dev/null -w "%{time_starttransfer}s\n" https://adrobotics.gtechme.info/
```

Before pushing a change that touches the build or the database, run `pnpm run build:production` locally with the dev server **stopped**; a running dev server rewrites the admin import map while the build reads it.

## Coming soon mode

The coming soon page is `src/components/ComingSoon.tsx`. It can always be viewed at `/coming-soon`.

There are two switches, both environment variables on Vercel. A change only takes effect on a new deployment.

- `COMING_SOON_HOSTS` lists the domains that show the coming soon page, comma-separated and without `https://`. Every other address of the same deployment keeps showing the site. This is how the public domain can be connected before launch while the staging address stays reviewable.
- `COMING_SOON=1` shows it on every address.

On an address where it is on:

- `/` shows the coming soon page, and every other page address redirects to `/` with a temporary redirect (307), so search engines do not treat it as permanent.
- Anyone signed in to the admin still sees the real site, so it can be reviewed on the live address. Sign out, or use a private window, to see what visitors see.
- The admin, the API, `/preview` and `/docs` are not affected. The contact form endpoint still accepts posts.

To open the site, remove the variable (or empty it) and redeploy. The domain is already connected, so there is no DNS change to wait for on launch day. The rule is in `src/lib/comingSoon.ts`.

## Before the real launch

See the open items in [Handover](handover.md): search-engine visibility, the form's rate limit, enquiry emails, and rotating the tokens.
