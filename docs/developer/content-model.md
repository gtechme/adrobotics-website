# Content model

## Overview

| Kind | Items | Notes |
| --- | --- | --- |
| **Pages** (collection `pages`) | Home, About Us, any others | A page is a slug plus a `layout` list of blocks. Has drafts. |
| **Content collections** | `solutions`, `robots`, `news`, `social-posts`, `faqs`, `team-members` | The items blocks show. No drafts. |
| **Library** | `media` | Photos and videos |
| **Enquiries** | `contact-submissions`, global `enquiry-settings` | See [Contact form and email](contact-form.md) |
| **Site-wide** | globals `header`, `footer` | |
| **Settings** | `users` | Admin accounts |

## Pages and blocks

`src/collections/Pages.ts` defines the page. `src/blocks/index.ts` defines the blocks. `src/components/Blocks.tsx` has one React component per block, and `RenderBlocks` maps a page's `layout` to them.

| Block (`blockType`) | Admin name | Repeats? |
| --- | --- | --- |
| `hero` | Hero (opening screen) | Once |
| `solutions` | Solutions | Once |
| `products` | Robots and intelligence layer | Once |
| `news` | News | Once |
| `social` | Social feed | Once |
| `contact` | Contact form | Once |
| `pageIntro` | Page title and intro | Once |
| `textWithCards` | Text with cards | Yes |
| `textWithPicture` | Text with picture | Yes |
| `team` | People (photo reel) | Once |
| `careers` | Careers (job listing) | Once |
| `faq` | Questions and answers | Once |
| `richText` | Text | Yes |

"Once" blocks are driven by scripts and use fixed ids (`#solutions`, `#contact`, `#careers`), so a second copy would break them. The list is `oncePerPage` in `src/blocks/index.ts`, enforced by the `layout` field's validation.

A page that contains a `hero` block gets the loader and home styling. Every other page gets inner-page styling.

### Adding a block

1. Define it in `src/blocks/index.ts` and add it to `pageBlocks`. Add its slug to `oncePerPage` if it relies on a fixed id or a script.
2. Add its component and a `case` in `src/components/Blocks.tsx`.
3. Run `pnpm generate:types`.
4. If it should be in the seed, add it to `src/seed.ts`.
5. Create a migration (see [Deployment](deployment.md)).
6. Add it to the section tables in the user guide.

## Blocks that show collection items

The Solutions, Robots, Social feed, People and Questions blocks each have a list field built with the `pick()` helper: a `hasMany` relationship the editor can add to, reorder and remove from. The component renders that list in that order, and falls back to the whole collection (sorted by `_order`) only when the list is empty.

News is the exception. It is automatic: the article ticked Featured (newest if several, or simply the newest if none), then the two newest others, by `publishedAt`.

## Headlines

Every headline uses one shared field group, `src/fields/headline.ts`:

| Field | Meaning |
| --- | --- |
| `before` | Plain text. Line breaks are kept. |
| `highlight` | The phrase set in PP Eiko Thin |
| `after` | Text after the highlight |
| `breakBeforeHighlight` | Put the highlight on its own line |
| `stop` | Add a Sky Blue full stop after the highlight |
| `mark.shape`, `mark.colour` | The hand-drawn mark (`u1` to `u3` underlines, `e1` and `e2` loops) |
| `mark.width`, `flatten`, `x`, `y`, `bold` | Fine-tuning |

`src/components/Headline.tsx` turns it into a `.eiko` span with `data-hl*` attributes, which `brand.js` reads to draw the mark. New blocks should reuse it.

## Links

Links are stored site-absolute: `/#solutions`, `/about`, or a full URL. `href()` in `src/lib/site.ts` turns `/#x` into `#x` when rendering the home page, because `site.js` listens for in-page links there.

## Drafts

Only `pages` has drafts (`versions: { drafts: true, maxPerDoc: 25 }`), without autosave.

- `getPage(slug)` returns the published page only. `getPage(slug, true)` returns the latest draft and is used only by `/preview/<slug>`.
- The collection's read access returns only published pages to anonymous requests, so drafts never leak through the API.
- Everything else saves straight to the live site.

## Admin conventions

The editors are not developers. Keep these when adding or changing fields:

- **Every field has a plain-language `label`**, and a `description` where it is not obvious, saying where it shows on the site. No auto-generated labels such as "Cta Label".
- **A block that shows items lists them** with `pick()`.
- **Anything fixed by the design, or not shown on the site yet, says so** in its help text.
- **Long forms are split into tabs.** Use unnamed tabs so the stored data keeps its shape.
- **Say "video", not "film"**, and "Address" or "Link name", not "slug".
- Collections and globals are grouped in the sidebar with `admin.group`. Block names are off (`disableBlockName`). The developer API tab is hidden (`hideAPIURL`).

## Names that differ from their labels

Kept to avoid data migrations:

| In the admin | In the code and database |
| --- | --- |
| Solutions block → "Solutions" list | `banners` |
| "Robots and intelligence layer" block | `products` |
| Robot / solution "Video" | `film`, `filmPosition`, `filmPoster` |
| "Address" / "Link name" | `slug` |
| "Questions and answers" | `faqs` |
| "People" | `team-members` |
| "Enquiries" | `contact-submissions` |
