# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The AD Robotics marketing site (dark theme, "demo-dark-v7") on **Payload CMS 3 inside Next.js 16 (App Router)**, with SQLite locally. It was converted from a hand-written static demo; the design, CSS and behaviour scripts are the static demo's, carried over unchanged, and Payload supplies the content.

The original static pages (`index.html`, `about.html`, root `assets/`) may be present in a local checkout as the visual reference; they are ignored by git and are not served by the app. Do not edit them to change the live site. The `adr-static-reference` launch configuration only works where those files exist.

Next.js writes `AGENTS.md` on `next dev`; it says this Next version differs from older ones and points at `node_modules/next/dist/docs/`. Read those docs before using a Next API you are unsure of.

## Commands

Payload needs Node 22.23.5 or newer. The system Node is older, so a second one is installed with Homebrew and must be first on `PATH` for every command:

```
export PATH=/opt/homebrew/opt/node@22/bin:$PATH
```

| Task | Command |
| --- | --- |
| Dev server (site at `/`, admin at `/admin`) | `pnpm dev -p 4390` |
| Production build | `pnpm build` |
| Lint | `pnpm lint` |
| Type-check | `pnpm exec tsc --noEmit` |
| Regenerate `src/payload-types.ts` after any schema change | `pnpm generate:types` |
| Regenerate the admin import map (after adding custom admin components) | `pnpm generate:importmap` |
| Load the demo content into an empty database | `pnpm seed` |
| Integration tests (Vitest) / one file | `pnpm test:int` / `pnpm exec vitest run --config ./vitest.config.mts tests/int/api.int.spec.ts` |
| End-to-end tests (Playwright) | `pnpm test:e2e` |
| Run a one-off script against Payload | `pnpm payload run path/to/script.ts` |

`.claude/launch.json` has `adr-payload` (the app, port 4390) and `adr-static-reference` (the old static pages, port 4391) for side-by-side comparison.

To start from scratch: delete `adr.db` and `media/`, then `pnpm seed`. The seed refuses to run if content already exists. The first visit to `/admin` asks you to create the first user.

Scripts run with `payload run` must `await` their work at the top level; the runner exits as soon as the file has been imported.

pnpm 11 reads build approvals from `pnpm-workspace.yaml` (`allowBuilds`), not from `package.json`.

## Architecture

### Content model: pages made of blocks

- **`pages` collection** (`src/collections/Pages.ts`): every page is a document with a slug and a `layout` list of blocks. The slug `home` is served at `/`, every other slug at `/<slug>` (`/home` redirects to `/`).
- **Blocks** (`src/blocks/index.ts`): one per designed section. Home sections: `hero`, `solutions`, `products`, `news`, `social`, `contact`. Page sections: `pageIntro`, `textWithCards`, `textWithPicture`, `team`, `careers`, `faq`, `richText`. Each has a component of the same name in `src/components/Blocks.tsx`; `RenderBlocks` maps one to the other. To add a section: add the block, add it to `pageBlocks`, add its component and a `case`, then `pnpm generate:types`.
- Most blocks are script-driven and use fixed ids (`#solutions`, `#contact`, `#careers`), so they are limited to one per page (`oncePerPage`, enforced by the `layout` field's validation). `textWithCards`, `textWithPicture` and `richText` can repeat.
- A page that contains a `hero` block is treated as a home-style page: it gets the loader, `ld-lock` and `loader.js`. Every other page gets `<body class="about">`, which the stylesheets use for inner-page styles (`src/lib/pages.ts`).
- **Globals** (`src/globals`): `header` and `footer` only.
- **Admin conventions** (the editors are not developers; keep these when adding fields):
  - Every field has a plain-language `label` and, where it is not obvious, a `description` saying where it shows on the site. No auto-generated labels such as "Cta Label".
  - A block that shows items from a collection lists them in the block with the `pick()` helper in `src/blocks/index.ts` (a `hasMany` relationship: pick, drag to order, remove, click to edit). The component uses that list and falls back to the whole collection only when it is empty. News is the one exception: it is automatic (featured, then newest).
  - Anything fixed by the design or not shown on the site yet says so in its help text.
  - Collections and globals are grouped in the sidebar (`admin.group`: Pages, Content, Enquiries, Library, Settings, Site-wide), block names are off (`disableBlockName`), and the developer API tab is hidden (`hideAPIURL`).
  - Some internal names differ from their labels and are kept to avoid a data migration: the Solutions block's list is `banners`, the "Robots and intelligence layer" block is `products`.
- **Collections for repeating content** (`src/collections`): `solutions` (the full-screen banners), `robots`, `news`, `social-posts`, `faqs`, `team-members`, `media`, and `contact-submissions`. The matching blocks hold only the section's heading and intro and query these collections. Those with `orderable: true` are sorted by `_order` (drag to reorder in the admin).
- **Headlines** use one shared field group, `src/fields/headline.ts`: text before, the PP Eiko phrase, text after, an optional Sky Blue full stop, and the hand-drawn mark (shape, colour, and fine-tuning numbers). `src/components/Headline.tsx` turns it into the `.eiko` span and `data-hl*` attributes that `brand.js` draws from. New blocks should reuse it.
- Links are stored site-absolute (`/#solutions`, `/about`). `href()` in `src/lib/site.ts` turns `/#x` into `#x` on the home page, which is what `site.js` listens for.
- Access: content is publicly readable and editable only when signed in. `contact-submissions` can be created by anyone and read only when signed in; the company-email rule is enforced on the server too (`src/lib/freeMail.ts`, mirroring the list in `site.js`).
- **Schema changes on SQLite.** In development Payload applies schema changes automatically, and adding fields or tables works. A change that makes it rebuild an existing table (removing a field, changing `required`, enabling drafts) can stop half way with `index ... already exists`, or stall waiting for a confirmation nobody can give, leaving the database half updated. For those: stop the dev server, move `adr.db` aside, run `pnpm payload run scripts/touch-db.ts` to create an empty database with the new structure, then `python3 scripts/copy-db-content.py OLD.db adr.db` to copy the content across (it reports anything left behind). Never run a `payload run` script while the dev server is applying a change of its own.

### Front end: server-rendered markup plus the original plain scripts

- `src/app/(frontend)/(home)` and `src/app/(frontend)/[slug]` each have their own root layout, because the body class and the loader script depend on the page's blocks. Both use `src/components/Document.tsx`, which links the three stylesheets from `/assets/css` in order, and both render through `src/components/PageView.tsx` (loader, logo, menu, blocks, footer).
- Pages are server components that read Payload through the local API and are `force-dynamic`, so admin edits show on the next request.
- Behaviour is still `public/assets/js/site.js`, `brand.js` and (home only) `loader.js`: IIFEs that work on the rendered DOM. `SiteScripts.tsx` loads them in order **after hydration**, so React never undoes their DOM changes. Consequences to respect:
  - Navigate between pages with plain `<a>` (full page loads), never `next/link`; the scripts initialise once per page view. The lint rules that object are turned off in `eslint.config.mjs` for this reason.
  - Markup the scripts or third parties rewrite (the Greenhouse `#grnhse_app` container) is rendered with `dangerouslySetInnerHTML` so React leaves it alone. Greenhouse's script starts on the window `load` event, so it is a normal `<script>` in the `careers` block, not loaded through `SiteScripts`.
  - `<video muted>` is written as an HTML string: React omits `muted` when rendering on the server, and autoplay needs it.
- `src/partials/*.html` holds fixed, design-owned markup kept verbatim from the static build (the loader SVG, the intelligence-layer diagram, the command-and-control panel, the social feed shell). The two product panels are illustrations and were deliberately left out of the CMS: only each tab's name and text are editable. `partial()` reads them. `loader.html` is one ~115 KB line; do not open or reformat it.
- Class names, ids and structure in the templates match the static pages one to one, because `site.js` and the CSS select on them. When changing a template, keep them.

### Production (Vercel)

- **Database:** Turso (hosted SQLite, from the Vercel Marketplace), through `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`, which Vercel sets on the project. Same `@payloadcms/db-sqlite` adapter as development; with those variables set, automatic schema updates are off and the structure changes only through the migrations in `src/migrations`.
- **Never put the Turso values in a local `.env`.** To run something against production, pass them for that one command only.
- **Changing the schema:** make the change, test it locally (the dev database updates itself, with the caveat under "Schema changes on SQLite"), then `pnpm migrate:create <name>` and commit the new files in `src/migrations`. The deploy applies them.
- **Deploy command:** `pnpm run build:production`, set in `vercel.json`. It runs the pending migrations, regenerates the admin import map, then builds. (Do not name a script `ci` or `deploy`: those are built-in pnpm commands, so `pnpm ci` does a clean install and never runs the script. That broke a deploy.)
- **Region:** `vercel.json` runs the site's functions in Mumbai (`bom1`), next to the Turso database (`aws-ap-south-1`). With the default region (Washington) every database call crossed the globe and pages took 3.5 to 4.5 seconds to respond. Keep the two together if either moves.
- **Live address:** https://adrobotics.gtechme.info
- **Uploads:** `@payloadcms/storage-vercel-blob`, switched on only when `BLOB_READ_WRITE_TOKEN` is set (connect a Vercel Blob store to the project). Locally uploads stay in `./media`. Files are uploaded from the browser straight to Blob because videos exceed Vercel's 4.5 MB request limit.
- **Production content** was loaded on 2026-11-28 by running `pnpm seed` once with the Turso and Blob variables set for that command (and the local `media/` folder moved aside, so filenames did not get a `-1` suffix). The seed refuses to run again while content exists.
- **Still to do for go-live:** import the GitHub repository (`gtechme/adrobotics-website`) into the Vercel project and deploy it, set `PAYLOAD_SECRET`, `SITE_URL` and the `GRAPH_*` / `MAIL_FROM` variables on Vercel, create the first admin user on the live site, and replace the contact form's in-memory rate limit, which does not hold across serverless instances.

### Admin branding

The admin is white-labelled as AD Robotics, not Payload: `admin.theme: 'dark'`, the tab title suffix and icons in `admin.meta`, the logo and emblem components in `src/components/admin` (registered under `admin.components.graphics`), and the brand colours and Inter in `src/app/(payload)/custom.scss`. The icons in `public/brand` were cut from the official logo artwork (`public/assets/media/image-02-04c23deb85.png`); the same favicon is linked from the site's `Document.tsx`.

### Drafts and live preview

- Pages have drafts, without autosave (`versions.drafts` in `src/collections/Pages.ts`). **Save draft** stores an edit; **Publish** puts it live. The public site and the public API only ever serve the published page (`getPage()` filters on `_status`, and the collection's read access does the same for anonymous requests). Autosave was tried and removed by decision: the preview reloads on every save, which is distracting while typing.
- The admin's live preview frame loads `/preview/<slug>` (`src/app/(frontend)/preview/[slug]`), which renders the latest draft and answers signed-in users only (404 otherwise). `preview` is therefore a reserved page address.
- `src/components/LivePreviewListener.tsx` (in every page) listens for Payload's save message (sent on Save draft and on Publish) and does a full reload, restoring the scroll position. It deliberately does not use Payload's `RefreshRouteOnSave` / `router.refresh()`, which would re-render under the site's DOM-driven scripts. In the preview the loader is left out and entrance animations are switched off (`html.in-preview`, end of `brand.css`), so the reloads are not distracting.
- Other collections and the globals have no drafts: saving them changes the site at once.

### Contact form

- No form builder plugin, by decision: there is one designed form. The visitor gets no email, only the success message on the form (editable on the page's Contact form section, passed to `site.js` as `data-success` / `data-error`).
- `site.js` posts to `POST /api/contact-submissions/submit`, a custom endpoint in `src/collections/ContactSubmissions.ts`. It ignores senders that fill the hidden `company_website` trap field, rate-limits per IP in memory (5 per 10 minutes, per server instance), then creates the enquiry. The collection's own create access is signed-in only, so the endpoint is the only public way in.
- The collection's `afterChange` hook emails the addresses in the `enquiry-settings` global (signed-in read only, so the addresses are not exposed) with reply-to set to the visitor, and records the outcome in the enquiry's read-only `notification` field. A mail failure never fails the submission.
- Mail goes through `src/email/graph.ts`, a Payload email adapter for Microsoft Graph (client-credentials token, then `/users/{MAIL_FROM}/sendMail`; needs the application permission `Mail.Send`). With the `GRAPH_*` / `MAIL_FROM` variables unset it logs the message instead of sending. It is covered by `tests/int/graph-mail.int.spec.ts`, which stubs `fetch`.
- Payload builds the email adapter once at start-up: restart the dev server after changing the adapter or its environment variables.

### Loader lock

A page with a `hero` block adds `ld-lock` to `<html>` in an inline script before anything renders. While it is set, Lenis is stopped, hero entrance animations are held and hash navigation waits; `loader.js` removes it when finished. Anything that should start "after the loader" keys off this class. Pages without a hero have no loader. The loader plays on first arrival and on reload only: the inline gate in `PageView.tsx` sets `ld-skip` instead of `ld-lock` when the visitor comes from another page of the site or uses back/forward, and `loader.js` then removes itself at once.

### CSS: three layers, later overrides earlier

All in `public/assets/css` (the live copies):

1. `site.css` — the original base: tokens (`--bg`, `--ink`, `--accent`, `--r`, `--gl`), the `.sq` button system, nav. Much of it is now overridden.
2. `v2.css` — append-only by feedback round: later `======` blocks override earlier ones for the same section (Solutions, Products and Footer each appear several times). The rule that applies is usually the **last** one in the file, so search the whole file for a selector before editing, and add to the end. It uses `!important` in places to beat `site.css`.
3. `brand.css` — the Brand Guidelines layer: Inter, PP Eiko Thin (`.eiko`), highlight marks, menu mark, loader, body-copy sizes.

After changing anything in `public/assets`, bump `V` in `src/components/Document.tsx` so browsers fetch the new file.

### Declarative hooks the scripts read

- `data-hl="<shape>"` draws a brand mark over a word (`u*` underlines, `e*` loops), tuned by `data-hl-c`, `-w`, `-h`, `-x`, `-y`, `-bold`. Normally produced by the headline field.
- `data-rv="rise"` with `style="--d:<delay>"` is a one-shot scroll reveal (`delay()` in `src/lib/site.ts`); `data-rv-stagger` staggers children.
- Solutions and product buttons still carry `data-reason` / `data-industry` from the original markup, but nothing uses them: by decision an enquiry is only a name and a company email, whichever Contact Us button was pressed.
- The social feed renders from the `#pulseData` and `#pulseIcons` JSON blocks, which the home page fills from `social-posts`.

### Not built yet

- News article pages and an "All articles" page (cards link to `externalUrl` or `#`).
- Terms and Privacy pages: create them in the admin as pages with a `pageIntro` and `richText` blocks, then point the footer's legal links at them.
- Enquiry emails are built but not live: the Microsoft Graph credentials (`GRAPH_*`, `MAIL_FROM` in `.env`, see `.env.example`) have not been supplied yet, so emails are written to the server log.
- The first deploy to Vercel. The production database (Turso) and media store (Vercel Blob) are set up and hold the seeded content, but the site has not been deployed. See "Production (Vercel)".
- Social posts, news, Vision/Mission and the team reel are placeholder content awaiting client assets; the About page's `team` block is switched off with its "Hide this section" box.

## Design and copy rules (from CHANGELOG.md)

`CHANGELOG.md` is the client-facing record of each feedback round and the source of truth for agreed design decisions. Read the relevant section before changing a section's layout or copy, and add an entry in the same plain-language style when a round changes something.

- Colours: Ink `#000000` base for every section, Graphite `#141112` for cards/fields/panels, Cloud White `#FFFEFA` text, Sky Blue `#86AAC3` accent, Raw Amber `#D68649` and Sage `#87995E` for marks.
- Headlines mix Inter with one phrase in PP Eiko Thin, upright. No italics anywhere.
- No full stop at the end of a one-sentence headline; multi-sentence headlines take a stop after each sentence.
- No em dashes in copy.
- One body size site-wide: 20px on wide screens, easing to 17px on smaller laptops, 16px on mobile, line height 1.5.
- Copy is client-approved ("Website Copy V1"). The seed (`src/seed.ts`) carries it word for word; do not reword it unless asked.
- Honour `prefers-reduced-motion`: the scripts read it once into `reduce` and skip motion.

## Agent skills

### Issue tracker

Issues and PRDs live in this repo's GitHub Issues (`gtechme/adrobotics-website`), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` and `docs/adr/` at the repo root, created when first needed. See `docs/agents/domain.md`.
