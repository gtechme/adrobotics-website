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
| `products` | Products | Once |
| `news` | News | Once |
| `social` | Social feed | Once |
| `contact` | Contact form | Once |
| `pageIntro` | Page opening (title, buttons, video) | Once |
| `textWithVideo` | Text with video | Yes |
| `team` | People (photo reel) | Once |
| `faq` | Questions and answers | Once |
| `richText` | Text | Yes |
| `legal` | Policy page (title and long text) | Once |

"Once" blocks are driven by scripts and use fixed ids (`#solutions`, `#contact`, `#abReel`), so a second copy would break them. The list is `oncePerPage` in `src/blocks/index.ts`, enforced by the `layout` field's validation.

A page that contains a `hero` block gets the loader and home styling. Every other page gets inner-page styling (`<body class="about">`); one with a `legal` block also gets `legal`, the black fade under the menu (`bodyClass()` in `src/lib/pages.ts`).

### Adding a block

1. Define it in `src/blocks/index.ts` and add it to `pageBlocks`. Add its slug to `oncePerPage` if it relies on a fixed id or a script.
2. Add its component and a `case` in `src/components/Blocks.tsx`.
3. Run `pnpm generate:types`.
4. If it should be in the seed, add it to `src/seed.ts`.
5. Create a migration (see [Deployment](deployment.md)).
6. Add it to the section tables in the user guide.

## Blocks that show collection items

The Solutions, Robots, Social feed, People and Questions blocks each have a list field built with the `pick()` helper: a `hasMany` relationship the editor can add to, reorder and remove from. The component renders that list in that order, and falls back to the whole collection (sorted by `_order`) only when the list is empty.

News is the exception. It is automatic: the article ticked Featured (newest if several, or simply the newest if none), then the two newest others, by `publishedAt`. A single article takes the full width (`.nw-one`).

Text with video is the other kind of list: `videos` is a `hasMany` upload. The first is the `<video>`'s `src`, and all of them go in `data-films`, which `site.js` plays one after the other.

## What each block and collection holds (design v9.2)

The fields follow the design build "demo-dark-v9.2" one to one. Nothing is kept for a layout that no longer exists.

| Item | Fields | Fixed by the design |
| --- | --- | --- |
| `hero` | headline, text, one button | The photo (`hero-humanoid.jpg`) |
| `solutions` block | headline, intro, the list, button text | |
| `solutions` item | name (the panel's heading), `tagline`, text, photo, `stillPosition`, video, `filmPosition`, `filmStart` | `filmStart` ("Video starts at", seconds): see below |
| `products` | headline, button text, five products (name and text each), the robot list. Order: Our robots (field `robots`), One brain (field `intelligenceLayer`, its name before 14 December 2026), Fleet orchestration, Robots as a service (field `robotsAsAService`, added 17 December 2026), Command and control. A product's text is a plain textarea with three conventions, turned into markup by `productText` in `Blocks.tsx`: an empty line starts a paragraph, rows starting with "- " make a list, `**words**` show in white | The diagram (partial) and the three videos with their first-frame photos (`fleet-desert-fence`, `raas-farm`, `ccx-light` in `public/assets/media`, named in `Blocks.tsx`) |
| `robots` item | name, optional `tag` ("coming soon"), text, photo, video | |
| `news` block | headline | |
| `news` item | Card: title, summary, photo, `externalUrl`. Full article: `headline` (optional, for a highlighted phrase), `lede`, `dateline`, `sections`. Side: date, Featured, `slug` | The article page's layout and its "News" back link |
| `legal` | headline (the page's `h1`), `dateLine`, the text (rich text: use Heading 2 for the parts) | |
| `social` | `hidden`, headline, intro, the list. Not on the site since v9.2 and not seeded | |
| `social-posts` item | network (now with TikTok), `handle`, link, photo, date label, video tick, text | |
| `contact` | headline, text, form button text, messages | The form's fields: name, company email, optional message |
| `pageIntro` | headline, `buttons` (up to two), `video`, `videoPoster`, `videoStart` | |
| `textWithVideo` | headline, text, `videos`, `videoPoster`, `videoStart`, `flip` | `videoStart` applies to the first video |
| `team` | `hidden`, headline, text, `buttons`, the photo list | |
| `team-members` item | `label` (admin only), photo | |
| `header` | links, each with an optional `dropdown` list; the button | The logo (`adr-logo-white.svg`) |
| `footer` | closing line, link columns (four), `office`, social links, copyright | The logo |

`buttons()` in `src/fields/link.ts` is the shared "up to two buttons" field: the first renders solid (`sq-pri`), the second outlined (`sq-sec`). A link that starts with `http` opens in a new tab (`newTab()` in `Chrome.tsx`).

## News articles

An article is a card on the home page and, optionally, a page of its own at `/news/<slug>` (`src/app/(frontend)/news/[slug]`, rendered by `src/components/Article.tsx`).

- **It has a page when it has at least one section** (`hasArticle()`). The card then links to it. A filled-in `externalUrl` wins and opens in a new tab; with neither, the card links nowhere.
- **`sections` is a blocks field with two blocks**, defined in `src/collections/News.ts` (they are not page blocks): `articleText` (heading, rich text, optional `quote` and `quoteBy`) and `articleList` (heading, items with a title and rich text). Both render as the About page's "heading left, content right" rows.
- **The cover is the card's photo**; its alt text is the media item's.
- **Words are kept whole.** The design writes `<span class="nb">` around hyphenated words and a no-break space in "Abu Dhabi" by hand; `Article.tsx` does both to whatever the editor types, including inside rich text (a custom text converter). Quotation marks are added around a quote that has none.
- `content` is the earlier single rich text field. It is hidden and unused, kept so no column was dropped.
- News has no drafts and no live preview. The admin's Preview button opens the article's page.

## Headlines

Every headline uses one shared field group, `src/fields/headline.ts`:

| Field | Meaning |
| --- | --- |
| `before` | Plain text. Line breaks are kept. |
| `highlight` | The phrase set in PP Eiko Thin |
| `after` | Text after the highlight |
| `breakBeforeHighlight` | Put the highlight on its own line |
| `stop` | Add a Sky Blue full stop after the highlight |
| `mark.shape`, `mark.colour` | The hand-drawn mark (`u1` to `u6` underlines, `e1` to `e3` loops, `s1` spiral) |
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
| "Products" block | `products` |
| Robot / solution "Video" | `film`, `filmPosition`, `filmPoster` |
| "Address" / "Link name" | `slug` |
| "Questions and answers" | `faqs` |
| "People" (photos for the reel) | `team-members` |
| Solution "Photo focus" | `stillPosition` |
| "Enquiries" | `contact-submissions` |

## "Video starts at"

The client chose the photos and cover images shown before a video, and each is a frame from somewhere inside it, so a video that started at 0 jumped away from its picture. `filmStart` (Solutions) and `videoStart` (`pageIntro`, `textWithVideo`) hold that moment in seconds; `at()` in `Blocks.tsx` adds it to the video's address as a media fragment (`#t=13.36`), which browsers honour on the first play. A loop, and the next video in a list, start at 0. Added by migration `20261211_211810_video_start` (five nullable columns).

To find the moment for a new pair, compare the picture with the video's frames (12 December 2026: done with `ffmpeg`, both scaled to 96x54 grey, lowest mean squared difference). The seed's values: Security 13.36, Facility management 1.36 (see below), Critical infrastructure 8.56, About film 6.04, robodog film 2. Logistics 10: the client's photo (`sol-logistics-banner.jpg`, still in `public/assets/media`) is not in the delivered video, which cuts to a close-up at 10.44s before the moment in the photo, so the seed uses `sol-logistics-frame.jpg`, frame 250 of the video (client decision, 12 December 2026).

Facility management: the client's photo (`sol-facility-banner.jpg`, kept) is at 2.48s, 0.16s before the video cuts to another shot, so the video changed shot as it faded in. The seed uses `sol-facility-frame.jpg`, frame 34 (1.36s), the start of the same shot (cuts at 1.32s and 2.64s; client decision, 12 December 2026). When choosing a moment, check it is not just before a cut: `ffmpeg -i video.mp4 -vf "select='gt(scene,0.2)',showinfo" -f null -` lists them.

Frames taken from a video for use as its photo need the colour conversion spelled out, or they come out slightly green: `ffmpeg -i video.mp4 -vf "select='eq(n,34)',scale=in_color_matrix=bt709:in_range=tv:out_color_matrix=bt601:out_range=pc" -frames:v 1 -q:v 1 frame.jpg`.

On a Solutions banner the video also takes the photo's focus point (`stillPosition`), and the photo's slow zoom is switched off (`brand.css`), so the two lie exactly on top of each other while one fades into the other.
