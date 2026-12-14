# Deployment

## Overview

| | |
| --- | --- |
| Host | Vercel, project `adrobotics-website`, team `clarel-gtech` |
| Environments | Production (`main`) and Staging (`staging`), each with its own database and media store. See [Environments](#environments). |
| Build command | `pnpm run build:production`, set in `vercel.json` |
| Functions region | Mumbai (`bom1`), set in `vercel.json` |
| Database | Turso, `aws-ap-south-1` (Mumbai) |
| Uploads | Vercel Blob, public stores |

## Environments

| | Production | Staging |
| --- | --- | --- |
| Branch | `main` | `staging` |
| Address | `www.adrobotics.com` (`adrobotics.com` redirects to it) and `adrobotics.gtechme.info` | `staging.adrobotics.com`, public for now (see below) |
| Vercel environment | Production | The custom environment `staging` (Settings → Environments), which tracks the `staging` branch |
| Database (Turso) | `adrobotics-website` | `adrobotics-website-staging` |
| Media (Vercel Blob) | `adrobotics-website-media` | `adrobotics-website-media-staging` |
| Used for | The real site and **all real content editing** | Trying code and database changes before they reach `main` |

Rules that keep the two apart:

- **Code moves from `staging` to `main`.** Push to `staging`, check it there, then merge into `main`.
- **Content does not move.** Editors work on production, using drafts and preview before publishing. Nothing copies staging content to production. Staging content is a snapshot of production taken on 2026-12-01; refresh it the same way when it has drifted (see below).
- **Enquiries stay on production.** Contact form submissions are real people's details and are never copied to staging.
- **Every variable is set per environment.** A variable added for Production does not exist on Staging, and the other way round. Check both when adding one.
- **Each Turso database is connected to one environment only**, with "Create database branch for deployment" off. Vercel treats a custom environment as a kind of preview: when the production database was still connected to Preview with that option on, Staging deployments were quietly given a throwaway copy of production instead of the staging database.
- **Ordinary preview deployments have no database** as a result. A branch other than `main` and `staging` will not build a working site; use Staging.
- **Vercel sign-in (Deployment Protection) is off since 13 December 2026**, switched off by request so Staging can be reviewed before the launch; switch it back on afterwards. Its usual state is on, set to "all except custom domains". That leaves Production's domains public, but `staging.adrobotics.com` still asks for a sign-in, because Vercel treats a custom environment like a preview. Switching the protection off is the only free way to open Staging, and it opens every `vercel.app` address too; it was tried on 4 December 2026 and reverted. `next.config.ts` sends `X-Robots-Tag: noindex, nofollow` on every Staging address and on any `vercel.app` address, so only Production's own domains can be indexed even if the protection is off.

What differs on Staging: `SITE_URL` is `https://staging.adrobotics.com`; `PAYLOAD_SECRET` is its own; the CAPTCHA uses Cloudflare's public test keys, which always pass; `COMING_SOON_HOSTS` is not set, so Staging always shows the site; email is not configured, so enquiries are saved but not sent.

### Refreshing Staging from production

Done by hand, with a one-off script that is not in the repository. What it has to do:

1. Read both sets of credentials from Vercel → Storage → the store → `.env.local` tab. Vercel does not return sensitive values through `vercel pull` or its API. Keep them in a file outside the repository and delete it afterwards.
2. Check both databases have the same tables and columns (both environments on the same migrations).
3. In one transaction on staging, with `PRAGMA defer_foreign_keys = ON`: empty every table except `payload_migrations`, then insert production's rows. Leave out `contact_submissions`, `users_sessions`, `payload_preferences*` and `payload_locked_documents*`.
4. In the copied rows, replace the production store's address (`k1zsaywlqkdffjkg.public.blob.vercel-storage.com`) with the staging store's (`t46dlhh5akotfwfo.public.blob.vercel-storage.com`). The `media` table stores full addresses.
5. Download each file named in the `media` table's filename columns from the production store, which is public, and upload it to the staging store under the same name, without a random suffix.

Admin users are copied, so staging accepts the production sign-in details as they were at the time of the copy.

### The DNS records

Managed by the client at AEserver. In place and verified in Vercel since 4 December 2026. Each domain also has a `_vercel` TXT record from Settings → Domains, because the domain was previously on another Vercel account; removing a domain from the project and adding it again would need a new one.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `216.150.1.1` |
| CNAME | `www` | `4eaf5bd21a7634b9.vercel-dns-016.com.` |
| CNAME | `staging` | `4eaf5bd21a7634b9.vercel-dns-016.com.` |

`adrobotics.com` redirects to `www.adrobotics.com`.

## What the build does

`pnpm run build:production` runs three steps:

1. `payload migrate`: applies any migration in `src/migrations` that the environment's database has not run yet. A structure change therefore reaches the staging database on the push to `staging` and the production one on the merge to `main`.
2. `payload generate:importmap`: regenerates the admin's component map.
3. `next build`.

## Environment variables on Vercel

Set each one for Production and, where Staging needs it, again for Staging.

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
| `COMING_SOON_HOSTS` | By hand | Domains that show the coming soon page, for example `adrobotics.com,www.adrobotics.com,adrobotics.gtechme.info`. Other addresses show the site. |
| `COMING_SOON` | By hand | `1` shows the coming soon page on every address. |
| `CONTACT_ALLOW_PERSONAL_EMAIL` | By hand | `1` lets the contact form take personal addresses (Gmail and so on). Unset, they are refused. |
| `ENQUIRY_RECIPIENT_DOMAINS` | By hand | Which domains may receive enquiries, for example `adrobotics.com,unifygroup.ai` |

Do not set `DATABASE_URL` on Vercel.

**About `BLOB_READ_WRITE_TOKEN`.** Vercel now connects Blob stores without a token by default, and its dashboard suggests revoking the read-write token. **Do not revoke it.** Payload's Blob adapter (`@payloadcms/storage-vercel-blob` 3.94) only works with the token: it reads the store's identity from it and switches itself off without it. If it is revoked, uploads from the admin stop working.

When connecting the Turso store, **"Create database branch for deployment" must be off for Production**. With it on, every production deployment would get a fresh copy of the database and lose edits and enquiries made on the previous one. Keep it off for every environment, and connect each database to one environment only: see [Environments](#environments).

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

**Then run it on a copy of real data before committing.** A migration is not one transaction: if a statement fails half way, the statements before it have already been applied and the deploy fails with the database in between. The generator gets three things wrong, all met in `20261210_215438_design_v9_1`:

- **It asks questions** ("is this table created or renamed?") when tables or columns are both added and removed, and needs a real terminal to answer. Answer "create" unless you really renamed something.
- **A new required field** becomes `ADD ... text NOT NULL`, which SQLite refuses on a table that has rows. Add `DEFAULT ''` by hand.
- **A new column on a table that is being rebuilt** is read from the old table in the copy step (`INSERT INTO __new_x (..., "new") SELECT ..., "new" FROM x`), which fails. Replace it in the `SELECT` with the value old rows should get.

To test: build a database with the old structure (move the new migration's two files out of `src/migrations` and restore `index.ts`, then `DATABASE_URL=file:./test.db pnpm payload migrate`), copy content into it (`python3 scripts/copy-db-content.py adr.old.db test.db`), put the migration back and run `DATABASE_URL=file:./test.db pnpm payload migrate` again. Delete `test.db` afterwards.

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

## Replacing the content with the seed

`pnpm seed:replace` puts an environment's content back to what `src/seed.ts` holds. It was added for design v9.1 (11 December 2026), where the content changed shape along with the layout, and is needed again for v9.2 (new copy, the press release, the privacy page).

It **deletes** every page, solution, robot, news article, social post, question, People photo and media file (the files in Blob too), loads them again from the seed, and overwrites the Menu and Footer. It keeps users, enquiries and the enquiry email settings. Anything an editor changed since the last seed is lost, so agree it with the client first.

1. Deploy the code, so the migration has run on that environment (check with `pnpm payload migrate:status`).
2. Run `pnpm seed:remote` in your own terminal. It asks for the environment's three values (`TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `BLOB_READ_WRITE_TOKEN`; pasted, not shown, not saved), shows the database's name and asks for the word "replace", moves the local `media/` folder aside, runs `pnpm seed:replace` and puts `media/` back, also when it fails (`scripts/seed-remote.sh`). The values are in Vercel under Storage, on the page of that environment's database and Blob store.
3. Open the site and the admin and check both pages.

By hand it is the same three things: move `media/` aside, `TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... BLOB_READ_WRITE_TOKEN=... pnpm seed:replace` (the values on that one command only, never saved in `.env`), move `media/` back.

Do Staging first. Between step 1 and step 2 the environment shows the old content in the new layout.

## Checking a deployment

```
# which region served the function: the second code should be bom1
curl -sI https://adrobotics.gtechme.info/ | grep -i x-vercel-id

# time to first byte
curl -s -o /dev/null -w "%{time_starttransfer}s\n" https://adrobotics.gtechme.info/
```

Before pushing a change that touches the build or the database, run `pnpm run build:production` locally with the dev server **stopped**; a running dev server rewrites the admin import map while the build reads it.

## Staging password

A shared password in front of Staging, so reviewers need one address and one password and no Vercel account. It is part of the site (`src/proxy.ts` and `src/lib/sitePassword.ts`), not a Vercel feature: Vercel's own password protection is a paid add-on, and Vercel sign-in needs an account.

- **On and off:** it is on wherever `SITE_PASSWORD` is set. Set it on the **Staging** environment in Vercel only (Settings → Environment Variables), then redeploy. Remove the variable and redeploy to switch it off. **Never set it on Production**: the public site would ask visitors for a password.
- **What it covers:** every page, `/admin`, `/docs` and the API answer with the password page (status 401) until the password has been entered. The site's static files (`/assets`, `/_next/static`) are left out, so that Production serves them straight from the CDN; on Staging someone who knows a file's exact address can still fetch it. Media on Blob has its own public address too.
- **What the visitor gets:** a cookie (`adr-site-access`, 30 days) holding a hash of the password, not the password. They are sent on to the page they asked for.
- **Changing the password:** change the variable and redeploy. The hash changes, so everyone is asked again. Do this to end someone's access; there are no individual passwords.
- **Limits:** it keeps the public and search engines out; anyone given the password can pass it on. A wrong password is answered after a short wait, but there is no lock after repeated attempts, so choose a long one. Link previews (WhatsApp, LinkedIn) and speed-test tools see the password page, not the site.
- **Uploads:** because the proxy now sees every request, `next.config.ts` raises `experimental.proxyClientMaxBodySize` (Next.js keeps only 10 MB of a request by default), which matters for a video uploaded in the admin locally.

To try it locally, put any value in `SITE_PASSWORD` in `.env`.

## Coming soon mode

The coming soon page is `src/components/ComingSoon.tsx`. It can always be viewed at `/coming-soon`.

There are two switches, both environment variables on Vercel. A change only takes effect on a new deployment.

- `COMING_SOON_HOSTS` lists the domains that show the coming soon page, comma-separated and without `https://`. Every other address of the same deployment keeps showing the site. On Production it is `adrobotics.com,www.adrobotics.com,adrobotics.gtechme.info`, so every public address of Production shows the coming soon page until launch. To review the full site on Production, sign in at `/admin` first, or use Staging, which does not set the variable.
- `COMING_SOON=1` shows it on every address.

On an address where it is on:

- `/` shows the coming soon page, and every other page address redirects to `/` with a temporary redirect (307), so search engines do not treat it as permanent.
- Anyone signed in to the admin still sees the real site, so it can be reviewed on the live address. Sign out, or use a private window, to see what visitors see.
- The admin, the API, `/preview` and `/docs` are not affected. The contact form endpoint still accepts posts.

To open the site, remove the variable (or empty it) and redeploy. The domain is already connected, so there is no DNS change to wait for on launch day. The rule is in `src/lib/comingSoon.ts`.

## Before the real launch

See the open items in [Handover](handover.md): search-engine visibility, the form's rate limit, enquiry emails, and rotating the tokens.
