# Front end

The front end is server-rendered markup plus the original site's plain CSS and JavaScript. This page explains the rules that keeps that combination working.

## The scripts

All in `public/assets/js`:

| File | Does |
| --- | --- |
| `site.js` | Everything interactive: smooth scrolling (Lenis), menu and the phone menu, solution panels, product tabs, social feed, FAQ, contact form, scroll reveals, the About videos |
| `brand.js` | The hand-drawn highlight marks, the menu mark, and the logo geometry used by the loader |
| `loader.js` | The logo-construction preloader. Loaded only on pages with a Hero block. |
| `../vendor/lenis.min.js` | Smooth scrolling |

They are IIFEs with no modules. Each block of code checks that its elements exist before running, so the same file works on every page. Keep that pattern.

`src/components/SiteScripts.tsx` loads them in order **after React has hydrated**.

## Rules that follow

1. **Use plain `<a>` links between pages, never `next/link`.** The scripts initialise once per page view. The lint rules that object are switched off in `eslint.config.mjs` for this reason.
2. **Keep class names, ids and structure.** `site.js` and the CSS select on them. The templates match the original static pages one to one.
3. **Markup that a script or a third party rewrites is rendered with `dangerouslySetInnerHTML`**, so React leaves it alone. Examples: the media inside solution and robot cards, the About videos with their pause buttons.
4. **`<video muted>` is written as an HTML string.** React leaves out `muted` when rendering on the server, and autoplay needs it.
5. **A third-party script that starts on the window `load` event must be in the page's HTML**, not loaded through `SiteScripts`. (The Greenhouse job listing was the example until design v9.1 replaced it with a "Join us" link.)
6. **Do not use `router.refresh()` or client-side navigation to update a page.** A re-render underneath the scripts undoes their DOM changes. The live preview reloads the frame instead.

## Fixed markup

`src/partials/*.html` holds markup kept verbatim from the static build and read at render time with `partial()`:

- `loader.html`: the loader's SVG. One line of about 115 KB. Do not open or reformat it.
- `cc-diagram.html`: the intelligence-layer diagram.
- `command-control.html`: the Command and control panel, a photo that turns into a video when pointed at.
- `pulse-shell.html`: the social feed's controls and card template.
- `pulse-icons.json`: the social network icons.

## CSS: three layers

All in `public/assets/css`. Later files override earlier ones.

1. **`site.css`**: the original base. Tokens (`--bg`, `--ink`, `--accent`, `--r`, `--gl`), the `.sq` button system, the menu. Much of it is now overridden.
2. **`v2.css`**: append-only, one block per feedback round. Later `======` blocks override earlier ones for the same section; Solutions, Products and Footer each appear several times. The rule that applies is usually the **last** one in the file, so search the whole file for a selector before editing, and add to the end. It uses `!important` in places to beat `site.css`.
3. **`brand.css`**: the Brand Guidelines layer. PP Mori, PP Eiko Thin (`.eiko`), highlight marks, loader, body copy sizes, the phone layout, and at the very end a marked block, "Website (CMS) additions", with what the website adds to the design build (see below).

### Taking a new design build

The design is delivered as a static build (a zip with `index.html`, `about.html` and `assets/`). The last one taken is **demo-dark-v9.1** (11 December 2026). To take the next:

1. Copy `site.css`, `v2.css`, `brand.css`, `brand.js`, the fonts and the media over the ones in `public/assets`.
2. Re-apply the website's own parts, which the design build does not have:
   - **`brand.css`**: the block at the end headed "Website (CMS) additions" (loader skip, keyboard focus, FAQ closing animation and rich-text lists, form success and busy states, preview mode, the CAPTCHA, hiding the header when the footer is in view, and the desktop News height fix).
   - **`site.js`**: take the new file, then put back the contact form block (it posts to `/api/contact-submissions/submit`), the FAQ open and close animation, and the "videos beside text" block at the end. Remove any Greenhouse code.
   - **`brand.js`**: the menu's "current page" test reads `aria-current="true"`, not the file name.
   - **`loader.js`**: the build has the loader inline in `index.html`; ours is this file plus `src/partials/loader.html` and the inline gate in `PageView.tsx`.
3. Compare the markup. `Blocks.tsx` and `Chrome.tsx` must produce the same elements, classes and ids as the build's pages. Update `src/partials/` from the build.
4. Bump `V`, then compare each page with the build side by side, on a wide screen and at phone width.

Two things in v9.1 are deliberately different from the build:

- **The header hides completely when the footer is in view**, logo included (`html.at-foot`). The build shows the logo again there; the client's earlier decision stands.
- **News on desktop has its own height.** In the build the single story collapses to a thin line on screens wider than 900px, because the grid is still sized as "what is left of a full screen" after the section stopped being one. The fix is the last rule in `brand.css`.

**After changing anything in `public/assets`, bump `V` in `src/components/Document.tsx`**, so browsers fetch the new file. It is the `?v=` on the stylesheet and script addresses.

## Hooks the scripts read from the markup

| Attribute | Effect |
| --- | --- |
| `data-hl="<shape>"` plus `data-hl-c`, `-w`, `-h`, `-x`, `-y`, `-bold` | Draws a brand mark over the element. Normally produced by the headline field. |
| `data-rv="rise"` with `style="--d:<delay>"` | A one-shot reveal when scrolled into view. `data-rv-stagger` on a parent staggers its children. |
| `#pulseData`, `#pulseIcons` (JSON blocks) | The social feed's posts and icons |
| `data-success`, `data-error` on `#ctForm` | The contact form's messages |
| `data-films` on a `.ab-video` video | The videos to play one after the other, separated by `\|` |
| `aria-current="true"` on a menu link | Marks the current page; `brand.js` draws the menu mark from it |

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

The same script is the loader's **safety net** (added with design v9.1 for phones): only `loader.js` lifts the loader, so if that script is slow or stops, the page would stay black and locked. The gate removes the loader and the lock after 6.5 seconds, 0.4 seconds after any script error, and when the page comes back from the browser's back/forward cache. `Document.tsx` also paints the page black in a `<style>` in the head, so there is no white flash before the stylesheets arrive.

## The coming soon page

`src/components/ComingSoon.tsx` is a copy of the holding page that was on `adrobotics.com` before this project took the domain over: a photograph of the earth at night, the name and "Coming Soon". The client asked for that page to be kept as it was, so match the original rather than the site's design rules here.

It stands alone. `ComingSoonDocument` in the same file is its own `<html>`: it loads only `public/assets/css/coming-soon.css`, the photograph (`public/assets/media/coming-soon-earth.jpg`) and Inter 600 from Google Fonts. None of the site's stylesheets or scripts are loaded, there is no loader, and nothing is read from the database, so the page still shows if the database cannot be reached.

- The drift of the photograph, the twinkling stars, the two shooting stars and the entrance of the words are CSS animations. With reduced motion they are switched off; that is the one addition to the original.
- The file has its own `V` for the `?v=` on its stylesheet and image. Bump it after changing either.
- The browser tab icon is this project's, not the original's placeholder.

How it is switched on is in [Deployment](deployment.md#coming-soon-mode).

## Live preview

- The admin's preview frame loads `/preview/<slug>`, which renders the latest draft for signed-in users.
- `src/components/LivePreviewListener.tsx`, present on every page, listens for Payload's save message and reloads the frame, restoring the scroll position.
- In the preview the loader is left out and entrance animations are switched off (`html.in-preview`, end of `brand.css`).

## Design and copy rules

`CHANGELOG.md` is the client-facing record of each feedback round and the source of truth for agreed design decisions. Read the relevant section before changing a section's layout or copy.

- Colours: Ink `#000000` base for every section, Graphite `#141112` for cards, fields and panels, Cloud White `#FFFEFA` text, Sky Blue `#86AAC3` accent, Raw Amber `#D68649` and Sage `#87995E` for marks.
- Headlines mix PP Mori with one phrase in PP Eiko Thin, upright. No italics anywhere.
- No full stop at the end of a one-sentence headline. Multi-sentence headlines take a stop after each sentence.
- No em dashes in copy.
- One body size site-wide: 20px on wide screens, 17px on smaller laptops, 16px on mobile, line height 1.5.
- Copy is client-approved ("Website Copy V1"). The seed carries it word for word. Do not reword it unless asked.
- Honour `prefers-reduced-motion`: the scripts read it once into `reduce` and skip motion.

## Admin branding

The admin is white-labelled as AD Robotics: the tab title and icons in `admin.meta`, the logo, icon and Help link in `src/components/admin`, and the colours and typeface in `src/app/(payload)/custom.scss`.

- **Themes.** `admin.theme: 'all'`: each person chooses Light or Dark on their Account screen, and the admin opens dark for anyone who has not chosen. Payload has no setting for a default (without its `payload-theme` cookie it follows the computer's setting), so `src/proxy.ts` gives a first visit to `/admin` that cookie, set to dark. Payload's third choice, Automatic, works by deleting the cookie, which the proxy would set back to dark on the next screen, so it is hidden in `custom.scss`. `custom.scss` sets the brand colours for both (`html[data-theme='dark']` and `html[data-theme='light']`). Sky Blue and Raw Amber are too pale as text on a light page, so text uses `--adr-accent-text` and `--adr-warn-text`, which are deeper shades on light. The logo and emblem are white artwork; the class `adr-art` shows them dark on the light theme. New admin styles should use Payload's `--theme-*` variables, not fixed brand colours, so they work in both.
- **Home screen.** `src/components/admin/Dashboard.tsx` replaces Payload's dashboard (`admin.components.views.dashboard`): a title, two shortcuts and three groups of link boxes. The only live figures are the count of new enquiries and a warning on Enquiry emails when nobody would be emailed. Several other layouts were tried and turned down; the list is in the component's comment. A new collection or global needs a box added there by hand.
- **Menu names.** The side menu shows each collection's and global's label; keep them short ("Menu", "Footer").
 The icons in `public/brand` were cut from the logo artwork.

## This documentation site

`/docs` is rendered from the Markdown in `docs/` by `src/lib/docs.ts` and `src/components/docs`. `docs/nav.json` is the table of contents. Images are served through `/docs/asset/...`, behind the same sign-in as the pages. See [Working on the project](contributing.md) for how to add a page.
