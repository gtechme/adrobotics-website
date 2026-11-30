# Front end

The front end is server-rendered markup plus the original site's plain CSS and JavaScript. This page explains the rules that keeps that combination working.

## The scripts

All in `public/assets/js`:

| File | Does |
| --- | --- |
| `site.js` | Everything interactive: smooth scrolling (Lenis), menu, solution panels, product tabs, social feed, FAQ, contact form, scroll reveals, video lightbox |
| `brand.js` | The hand-drawn highlight marks, the menu mark, and the logo geometry used by the loader |
| `loader.js` | The logo-construction preloader. Loaded only on pages with a Hero block. |
| `../vendor/lenis.min.js` | Smooth scrolling |

They are IIFEs with no modules. Each block of code checks that its elements exist before running, so the same file works on every page. Keep that pattern.

`src/components/SiteScripts.tsx` loads them in order **after React has hydrated**.

## Rules that follow

1. **Use plain `<a>` links between pages, never `next/link`.** The scripts initialise once per page view. The lint rules that object are switched off in `eslint.config.mjs` for this reason.
2. **Keep class names, ids and structure.** `site.js` and the CSS select on them. The templates match the original static pages one to one.
3. **Markup that a script or a third party rewrites is rendered with `dangerouslySetInnerHTML`**, so React leaves it alone. Examples: the media inside solution and robot cards, the Greenhouse container.
4. **`<video muted>` is written as an HTML string.** React leaves out `muted` when rendering on the server, and autoplay needs it.
5. **A third-party script that starts on the window `load` event must be in the page's HTML**, not loaded through `SiteScripts`. Greenhouse is the example: it is a normal `<script>` in the Careers block.
6. **Do not use `router.refresh()` or client-side navigation to update a page.** A re-render underneath the scripts undoes their DOM changes. The live preview reloads the frame instead.

## Fixed markup

`src/partials/*.html` holds markup kept verbatim from the static build and read at render time with `partial()`:

- `loader.html`: the loader's SVG. One line of about 115 KB. Do not open or reformat it.
- `cc-diagram.html`: the intelligence-layer diagram.
- `command-control.html`: the camera-feed panel.
- `pulse-shell.html`: the social feed's controls and card template.
- `pulse-icons.json`: the social network icons.

## CSS: three layers

All in `public/assets/css`. Later files override earlier ones.

1. **`site.css`**: the original base. Tokens (`--bg`, `--ink`, `--accent`, `--r`, `--gl`), the `.sq` button system, the menu. Much of it is now overridden.
2. **`v2.css`**: append-only, one block per feedback round. Later `======` blocks override earlier ones for the same section; Solutions, Products and Footer each appear several times. The rule that applies is usually the **last** one in the file, so search the whole file for a selector before editing, and add to the end. It uses `!important` in places to beat `site.css`.
3. **`brand.css`**: the Brand Guidelines layer. Inter, PP Eiko Thin (`.eiko`), highlight marks, loader, body copy sizes, and the small additions made during the CMS work (form success colour, preview mode).

**After changing anything in `public/assets`, bump `V` in `src/components/Document.tsx`**, so browsers fetch the new file. It is the `?v=` on the stylesheet and script addresses.

## Hooks the scripts read from the markup

| Attribute | Effect |
| --- | --- |
| `data-hl="<shape>"` plus `data-hl-c`, `-w`, `-h`, `-x`, `-y`, `-bold` | Draws a brand mark over the element. Normally produced by the headline field. |
| `data-rv="rise"` with `style="--d:<delay>"` | A one-shot reveal when scrolled into view. `data-rv-stagger` on a parent staggers its children. |
| `#pulseData`, `#pulseIcons` (JSON blocks) | The social feed's posts and icons |
| `data-success`, `data-error` on `#ctForm` | The contact form's messages |
| `data-film` | Opens the hero video lightbox |

Solutions and product buttons still carry `data-reason` and `data-industry` from the original markup. Nothing uses them.

## State classes on `<html>`

| Class | Meaning |
| --- | --- |
| `ld-lock` | The loader is playing. Lenis is stopped, hero animations are held, hash navigation waits. `loader.js` removes it when done. |
| `ld-skip` | The loader was skipped for this visit. |
| `in-preview` | The page is in the admin's live preview. Entrance animations are off. |
| `js-rv` | Scroll reveals are armed. |
| `at-foot` | The footer wordmark is in view. The header logo and the whole navigation bar fade out (rules in `v2.css` and at the end of `brand.css`), so the footer's own logo and links are the only ones on screen. Set by `site.js`. |
| `lenis`, `nav-solid`, `nav-plain` | Set by the scripts |

## The loader

A page with a Hero block runs a small inline script before anything paints (`LOADER_GATE` in `src/components/PageView.tsx`). It decides whether the loader plays:

- **Plays** on first arrival and on reload. The page is also scrolled to the top, so the loader never lifts onto a restored scroll position.
- **Skipped** when the visitor comes from another page of the site, uses back or forward, or the page is inside a frame (the live preview).

## The coming soon page

`src/components/ComingSoon.tsx` is the home hero's stage with its own words and no header, menu or footer. It reuses the hero's markup and ids (`.hero2`, `#hFrame`, `#l1`, `#l2`, `#side`, `#fx`) on purpose, so the loader, the entrance animation, the highlight mark and the drifting light field all apply without new script. Its own rules are at the end of `brand.css` under `body.cs`:

- The hands keep reaching for each other and stop just short of touching. This animates `--hp`, the same value the hero uses to place the hands (`--hp: 1` is fingertips together), registered with `@property` so it can be animated. With reduced motion the hands hold the photo's pose.
- The page is one screen and does not scroll.
- The copyright line sits bottom right on wide screens, clear of the mark under the headline, and on the left edge with everything else at 900 pixels and below.

The copyright line comes from the Footer global. The other words are written in the component: the sentence about AD Robotics is the approved hero subheading; "Coming soon" and "Our new website is on its way" are not client-approved copy yet. How it is switched on is in [Deployment](deployment.md#coming-soon-mode).

## Live preview

- The admin's preview frame loads `/preview/<slug>`, which renders the latest draft for signed-in users.
- `src/components/LivePreviewListener.tsx`, present on every page, listens for Payload's save message and reloads the frame, restoring the scroll position.
- In the preview the loader is left out and entrance animations are switched off (`html.in-preview`, end of `brand.css`).

## Design and copy rules

`CHANGELOG.md` is the client-facing record of each feedback round and the source of truth for agreed design decisions. Read the relevant section before changing a section's layout or copy.

- Colours: Ink `#000000` base for every section, Graphite `#141112` for cards, fields and panels, Cloud White `#FFFEFA` text, Sky Blue `#86AAC3` accent, Raw Amber `#D68649` and Sage `#87995E` for marks.
- Headlines mix Inter with one phrase in PP Eiko Thin, upright. No italics anywhere.
- No full stop at the end of a one-sentence headline. Multi-sentence headlines take a stop after each sentence.
- No em dashes in copy.
- One body size site-wide: 20px on wide screens, 17px on smaller laptops, 16px on mobile, line height 1.5.
- Copy is client-approved ("Website Copy V1"). The seed carries it word for word. Do not reword it unless asked.
- Honour `prefers-reduced-motion`: the scripts read it once into `reduce` and skip motion.

## Admin branding

The admin is white-labelled as AD Robotics: `admin.theme: 'dark'`, the tab title and icons in `admin.meta`, the logo, icon and Help link in `src/components/admin`, and the colours and typeface in `src/app/(payload)/custom.scss`. The icons in `public/brand` were cut from the logo artwork.

## This documentation site

`/docs` is rendered from the Markdown in `docs/` by `src/lib/docs.ts` and `src/components/docs`. `docs/nav.json` is the table of contents. Images are served through `/docs/asset/...`, behind the same sign-in as the pages. See [Working on the project](contributing.md) for how to add a page.
