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
- `cc-diagram.html`: the diagram of the One brain tab (it still reads "Intelligence layer" in its centre). Its humanoid is `cc-humanoid-silhouette.webp` (client request, 15 December 2026): the client's silhouette photo at its full width, with its edges faded to transparent so the whole glow behind the figure stays, as in the photo, dimmed by a third so that it does not outshine the rest of the diagram. The image is wider than the render it replaced, so its floor ring carries `style="width:78%"` to keep the ring the same size. The dev server keeps partials in memory (`partial()` in `src/lib/site.ts`), so restart it to see a change to this file.
- `pulse-shell.html`: the social feed's controls and card template.
- `pulse-icons.json`: the social network icons.

## CSS: three layers

All in `public/assets/css`. Later files override earlier ones.

1. **`site.css`**: the original base. Tokens (`--bg`, `--ink`, `--accent`, `--r`, `--gl`), the `.sq` button system, the menu. Much of it is now overridden.
2. **`v2.css`**: append-only, one block per feedback round. Later `======` blocks override earlier ones for the same section; Solutions, Products and Footer each appear several times. The rule that applies is usually the **last** one in the file, so search the whole file for a selector before editing, and add to the end. It uses `!important` in places to beat `site.css`.
3. **`brand.css`**: the Brand Guidelines layer. PP Mori, PP Eiko Thin (`.eiko`), highlight marks, loader, body copy sizes, the phone layout, and at the very end a marked block, "Website (CMS) additions", with what the website adds to the design build (see below).

### Taking a new design build

The design is delivered as a static build (a zip with `index.html`, `about.html`, since v9.2 `press-release.html` and `privacy.html`, and `assets/`). The last one taken is **demo-dark-v9.2** (11 December 2026). To take the next:

**The quick way, when the build is a small step from the last one** (how v9.2 was taken): keep the previous build's zip, and merge each changed file three ways, `git merge-file public/assets/css/brand.css <previous build>/assets/css/brand.css <new build>/assets/css/brand.css` (the same for `site.css`, `site.js`, `brand.js`). The website's own parts stay where they are. The one conflict to expect is at the end of `brand.css`, where both sides append: put the build's new rules first and the "Website (CMS) additions" block after them. Then go to step 3. Do not delete the Inter font files when a build drops them: the admin and `/docs` use them.

**The long way, after a big change:**

1. Copy `site.css`, `v2.css`, `brand.css`, `brand.js`, the fonts and the media over the ones in `public/assets`.
2. Re-apply the website's own parts, which the design build does not have:
   - **`brand.css`**: the block at the end headed "Website (CMS) additions" (loader skip, keyboard focus, FAQ closing animation and rich-text lists, form success and busy states, preview mode, the CAPTCHA, hiding the header when the footer is in view, and the desktop News height fix).
   - **`brand.js`**: take the new file, then put back the hero stroke's timing (the `afterLoader(function () {` line in the stroke block, which reads the headline animation's `currentTime`).
   - **`site.js`**: take the new file, then put back the contact form block (it posts to `/api/contact-submissions/submit`), the reveal safety net's "is anything on screen" test (in the `[data-rv]` block), the FAQ open and close animation, and the seven blocks at the end: the body text's line rise, the "back to top" button, "videos beside text", the Solutions banner text (`.sv-in`), the sliding menu dot, the hero paragraph lines, and the one that lets the page scroll while the pointer is over the Message box (the box only holds the wheel while it has text of its own to scroll). Remove any Greenhouse code.
   - **`brand.js`**: the menu's "current page" test reads `aria-current="true"`, not the file name.
   - **`loader.js`**: the build has the loader inline in `index.html`; ours is this file plus `src/partials/loader.html` and the inline gate in `PageView.tsx`.
3. Compare the markup (`diff` the previous build's pages with the new ones). `Blocks.tsx`, `Chrome.tsx` and `Article.tsx` must produce the same elements, classes and ids as the build's pages. Update `src/partials/` from the build, the copy in `src/seed.ts`, and the tab icons in `public/brand` and `public/favicon.ico`.
4. Bump `V`, then compare each page with the build side by side, on a wide screen and at phone width.

### Products: five products on one screen, three of them videos

Since 17 December 2026 (client copy, layout by the design team) the Products section has five products: Our robots, One brain, Fleet orchestration, Robots as a service, Command and control (four from 14 December, when One brain and Fleet orchestration came in). The order and the addresses are fixed in two places that must agree: `tabs` in `Products` (`Blocks.tsx`) and `PROD_KEYS` in `site.js`. `/#intelligence-layer`, the second tab's old address, still opens it (`PROD_OLD`).

The layout is one screen on a desktop. `Products` in `Blocks.tsx` renders the whole structure, and `site.js` only attaches behaviour to it (the block "Products is one screen" inside `if (cp)`); nothing is moved or built in the browser, so the section looks right from the first paint. The structure the script and the styles expect: the section has the classes `cp2 cp-hz`; under the heading a row of tabs (`.cp-idx`, `role="tablist"`, one `<button role="tab" id="pt-<address>">` per product, the first with the class `on`); then the list (`.cp-list`), where each product (`.cp-it`, with the product's address as its id, `aria-hidden` on all but the open one) holds its media first (`.cp-stage.cp-stage-m.cp-media`, containing that product's `.cp-panel`) and then its text in a `<button tabindex="-1">` (a button only because the design's styles are written for `.cp-it > button`; it does nothing when pressed). Choosing a tab slides its product in from the right, or from the left when going back. Only the product that leaves and the one that arrives move: the ones between them get the class `cp-skip` (no transition), so a jump from the first tab to the last does not drag the others across the screen. The arriving product's text rises line by line, like the rest of the site's text: `cpSplit` in `site.js` cuts each paragraph and list row into the lines it wraps to (`.pl > .pli`, keeping the white `<b>` words, and again when the width changes), and the product that has just been chosen gets the class `cp-in`, which starts the rise as the slide lands (`cp-rise` in `brand.css`). The same rise plays once for the product that is open when the section is first scrolled to: until then the section has the class `cp-wait`, which holds the lines below their edges, and an IntersectionObserver on `.cp-list` removes it and sets `cp-in`. Nothing rises under reduced motion, in the admin's preview, or when the section is already on screen as the page opens. A paragraph that is nothing but `**words**` is the product's headline: `productText` gives it the class `cp-hd`, and `brand.css` sets it white and, on a desktop, larger (22 to 28px). On phones it stays at the text's size, under the product name that is shown there. A list row's marker is the footer's Head office square (7px, `#86AAC3`). Once a row is cut into lines (`.cp-cut`) the square is drawn by the row's first line, so it rises with it. On a desktop screen too short for the section (about 1280 by 720), the row of names would slide under the menu at the end of the longest text; `cpFade` in `site.js` fades it out over the last 48px before the menu instead (`--cp-idx-o`), and it cannot be clicked once nearly gone. It was not made sticky there because a sticky row would take about 60px from the media on the screens with the least room. The white line above the chosen name is one line for the whole row (`.cp-idx::before`), as wide as that name's column; `cpLine` in `site.js` gives it the column's position and width (`--ix`, `--iw`) and it slides to the next name in step with the product. Arrow keys move between tabs. On phones and tablets the row of names sticks directly under the menu: `cpNavH` in `site.js` puts the menu's real height in `--cp-nav` (72px on phones, 88px on tablets), and `.cp-list` is its own stacking context there so the chosen panel's `z-index` cannot lift the media over the names. Where the names do not all fit (phones), an arrow over a fade sits at each edge the row continues past (`.cp-more-l` and `.cp-more-r`, two zero-width sticky items at the end of the row, hidden from screen readers because the tabs already do the job); `cpMore` in `site.js` shows them from the row's scroll position, and a tap moves to the previous or next product. The client asked for this on 18 December 2026 because nothing showed that the row had more than three names. On phones the row of names scrolls sideways and stays under the menu, and a sideways swipe on the product also changes it. The styles are at the end of `brand.css` (the sections dated 17 Dec). The layout came from the design team on 17 December 2026 as edits to a standalone HTML copy of the site, in which the script built this structure from the earlier accordion markup when the page loaded; the same day the structure was moved into `Blocks.tsx` and the accordion code (panels moved in and out of a shared box, tap to close on phones) was removed from `site.js`. A copy of the site given to the design team from now on carries the new markup, so their `site.js` and ours stay comparable.

A product's text can hold paragraphs and a short list. Editors type it as plain text; `productText` in `Blocks.tsx` turns it into `.cp-p` (paragraph), `.cp-lead` (white opening phrase, from `**words**`), `.cp-ul` and `.cp-li` (list rows, `<b>` for the white term). They are all spans, because the text sits inside the product's `<button>`. On a desktop the text and media columns are fixed at 40% and 60% for every product, and the section is at least one screen tall and grows when the longest text (One brain) needs more (the last block of `brand.css`, "one size of media for every product"). The five products share one grid cell of `.cp-list`, so the list is as tall as the tallest of them and the page below does not move when the product changes. The product text is 17.5px on a desktop, a little under the site's body size, chosen on 18 December 2026: One brain then needs 9px more than one 1440 by 900 screen (17px fits it exactly). Where the section is taller than the window (about 850px on a 1280 by 720 screen; it fits 1920 by 1080), the media is sticky and stays in view while the text scrolls past; `.cp-list` uses `overflow:clip`, not `hidden`, because `hidden` would stop that. The robot cards fill the media box edge to edge like the videos. Since 18 December 2026 (design team) the media stops at the right page margin, in line with the row of names and the button above it: `.cp-list` still reaches the screen edge so the text column keeps its width, the media is `calc(100% - var(--gr))` wide, and `.cp-list` is clipped at the margin (`clip-path`, which unlike `overflow:hidden` leaves the sticky media working) so a product slides in from the margin, not from the screen edge. The design team's first version kept the section to exactly one screen by having `site.js` widen the text column and shrink the type until One brain fitted (`cpFitText`), which made the media a different size on every screen; that script and its scrolling fallback (`cpOvf`) were removed on 17 December 2026 when the height was allowed to grow instead.

Robots as a service shows the client's farm video ("FM Farm Leaking Pipe", cut before its closing logo: 16.88 seconds, 1920 by 1080, no sound). It arrived at 10.8 MB and was encoded again like the other two, at `-crf 25` because grass and palms cost more data: 8.1 MB, every one of its 422 frames kept. It starts at 7.58 seconds, on the close shot of the robodog under the palm, which is the moment the design team chose for the still; `raas-farm.jpg` is that frame taken from the encoded video itself (frame 189), so the photo and the video's first picture are the same. Until 18 December 2026 the video started at 0.01 seconds, on the wide shot, and the photo jumped when it began.

Fleet orchestration, Robots as a service and Command and control each show a video over a photo (`feed()` in `Blocks.tsx`, class `.cp-ccx`). `site.js` drives every `.ccx-feed--main` on its own: the video plays by itself while its tab is open and the feed is on screen, on every screen size (client request, 14 December 2026; before, on a desktop, a mouse had to be over it), and stops on a tab change or when scrolled away. Under reduced motion it does not start; the photo stays. Both videos are the client's 1920 by 1080 files ("Desert Fence", "Light 1"; swapped in on 14 December 2026 for the 848 by 480 placeholders) without sound. They arrived at 15 MB and 12 MB, so each was encoded again to the weight of the Solutions videos (7.6 MB and 7.8 MB) with no visible loss and every frame kept (`ffmpeg -i in.mp4 -an -c:v libx264 -preset slow -crf 23 -profile:v high -pix_fmt yuv420p -movflags +faststart out.mp4`); each photo is taken from the encoded file. They work like the Solutions videos: the address carries a start time (set in `feed()`: 0.8 seconds for Fleet orchestration, where the robot has come out from behind the bush and half a second before the shot changes at 1.32; 0.01 for Command and control, which is its first frame; both asked for on 14 December 2026), the photo is the video's frame at exactly that moment, and `filmEnter` holds the video on that frame while it fades in, so the hand-over cannot be seen; every play starts from there again. The photo's zoom from the build is switched off for the same reason (end of `brand.css`). Both addresses carry `?v=` (the `V` of `Document.tsx`), so after a swap under the same file name a bump of `V` makes browsers fetch the new photo and video. To replace one, pick a sharp moment, set it in `feed()` and make the photo from that frame (`ffmpeg -i x.mp4 -vf "select=eq(n\,20)" -frames:v 1 x.jpg` for 0.8s at 25 frames a second).

### Motion: the website's timings

The website's own rules (the block at the end of `brand.css`) take their timings from seven values defined at the top of that block (12 December 2026). The design build above it keeps its own numbers; do not rewrite those, or the next build will not merge.

| Kind of movement | Value | Used by |
| --- | --- | --- |
| Coming in | `--t-in` (1.1s) on `--e-in` (`cubic-bezier(.16,1,.3,1)`), lines `--t-step` (80ms) apart | text rising line by line |
| Changing state | `--t-move` (0.7s) on `--e-move` (`cubic-bezier(.7,0,.2,1)`) | Products tabs, Questions, their arrow and plus sign |
| Fading in | `--t-fade` (0.7s) on `--e-fade` (`ease`) | buttons, the News card, arrows, plus signs, an open answer |
| Small and quick | `--t-quick` (0.3s) | the back to top button, hover colours |

The rule for what moves: text rises by line, titles and media are simply there, controls fade. Two places repeat these numbers in script and must be changed with them: the Questions' open and close (`faqSet` in `site.js`, 700ms on the `--e-move` curve) and `filmFade` (the Solutions video's fade). Left on their own timings on purpose: the hero at page load (1s button fade), the robot cards (0.9s) and the Solutions photo-to-video fade (1.4s).

Twenty-two things are deliberately different from the build (kept through v9.2):

- **On a policy page the date line is above the text column's top line**, not under the title as in the build (client request, 12 December 2026): `Legal` in `Blocks.tsx` wraps the date and `.lg-body` in `.lg-main`; two rules at the end of `brand.css`. The date has no reveal (`data-rv` removed): nothing on a policy page's text animates.
- **The header stays when the footer is in view**, logo and menu (client request, 12 December 2026). An earlier request had the whole header fade out there; those rules were removed from `brand.css`. `html.at-foot` is still set by `site.js` and no longer changes the header.
- **News on desktop has its own height when there are several stories.** In the v9.1 build the grid collapsed to a thin line on screens wider than 900px, because it is still sized as "what is left of a full screen" after the section stopped being one. Build v9.2 fixed the single story itself (`.nw-one`); the website's rule in the additions block at the end of `brand.css` now only covers two or three stories (`.nw-grid:not(.nw-one)`), which the build still does not.
- **Robot cards do not re-wrap while they open and close** (client request, 11 December 2026). The tag after a name ("coming soon") is always on its own line; names and tags stay on one line each, sized from the row's width so the widest still fits a narrowed card; the description is set to its open-card width, so it is revealed instead of re-flowing; an open card takes 43% of the row instead of 54%; and the text's height, gap and fade run on the card's own 0.9 second curve, so the two move together (before, the text had fully appeared when the card was half open). The rules are the last block of `brand.css`, and rely on `--n` (the number of cards) set on `.prod-row` by `Blocks.tsx`. A robot name or tag wider than about "Delivery Bot" is cut off at the card's edge when the card is narrow.
- **The Products tabs on the left open and close without jumping** (client request, 11 December 2026). Since v9.2 the tab's title is a `span.cp-tx` beside a chevron (`svg.cp-ar`), which does not touch this. The text under a tab is wrapped in an extra `span.cp-di` (in `Blocks.tsx`, not in the build), so its real height can be animated on the same 0.7 second curve as the tab's top line. The closing tab and the opening tab move together and the button under the list stays where it is. The rules are the last block of `brand.css`.
- **The Products left column is spread over the stage's height** on desktop (client request, 11 December 2026): the headline is level with the top of the stage, the button with its bottom, the tabs between. Where the column is taller than the stage (narrow, short windows) the list's own margins are the gaps, as before. The rule is the last in `brand.css`.
- **The name and tagline on a Solutions banner come in once and stay** on desktop (client request, 11 December 2026). The build ties all the text to the active banner (`.is-on`), which is only true once the banner is half way up: its dark panel slid in empty, the text popped in while it was still moving, and faded out again when the next banner took over. A block at the end of `site.js` sets `.sv-in` while the banner is on screen, splits the name and tagline into `.pl > .pli` lines numbered in reading order (`--i`) and adds `.in` when the name is itself on screen; `brand.css` makes each line rise from behind its own edge in the hero's 1.1 seconds and curve, 80ms apart. The description and the button do not animate at all (`.still`, client decision: with the next banner rising under them, any motion there looked wrong). The lines are measured again on resize and when the fonts arrive; phones and reduced motion keep plain text.
- **The menu has one dot that slides** (client request, 11 December 2026), instead of a dot per link popping in and out. A block at the end of `site.js` adds `span.nav-dot` to `.nav-links` and moves it under the link being pointed at or focused, otherwise under the current one (`.is-picked` or `aria-current="true"`); the per-link dots are hidden by `.has-dot`, and still work if the script does not run.
- **The hero comes in as one sequence** (client request, 11 December 2026): headline words 50ms apart, the second line at 0.2s, the paragraph line by line from 0.3s (80ms apart, each rising from behind its own edge like the headline), then the button fading in (opacity only), and the hand-drawn stroke from 0.2s, together with the line it sits under, counted from the headline's own animation (`brand.js`; in the build, 1.5s after the script ran). In the build the third headline word had no delay and came first, and the paragraph and button faded in as one block. `PageView.tsx` sets `html.h-js` before paint, the last block of `site.js` splits `#para` into `.pl > .pli` lines timed from the headline's own animation and puts the plain text back when they are in, and `brand.css` holds the delays. Without the script the build's block fade plays.
- **The robot cards' description is smaller than the body size** on desktop (client request, 11 December 2026): at most 18px instead of 22px, so the open card reads as a caption in about six lines instead of eight. The robot's name keeps its size, which matches the tab titles on the left.
- **Body text is at most 20px on desktop** (client request, 11 December 2026), where the build goes up to 22px: `--bodyP` is `clamp(18px,1.364vw,20px)` above 900px, set at the end of `brand.css`. Phones keep 17px.
- **"Back to top" follows the page** (client request, 11 December 2026). In the build the round button is the last thing in the footer's bottom row. On the website it is `a.ft3-up.to-top#toTop`, rendered by `ToTop` in `Chrome.tsx` after `<main>`: fixed to the bottom right corner, shown once the visitor has scrolled down a screen, whichever way they then scroll (a block at the end of `site.js` sets `.on`; hiding it on the way up was tried and dropped), and pushed up by the copyright line as the footer scrolls in (the same block sets `--lift` on every scroll frame, so it moves with the page and stays 14px above that line). The footer's bottom row is then the logo and the copyright line, which ends at the right edge. The rules are at the end of `brand.css`.
- **Nothing but text travels** (client request, 11 December 2026: one motion on the site). Media with `[data-rv="open"]` (the About videos, the photo reel, an article's cover) is simply there, like the home page's photos and videos; in the build it opens out from a smaller, zoomed-in crop. What the build fades up as a block (`[data-rv="rise"]`: button rows, the News card, lists, an article's text) fades in where it stands, without the 32px rise. Three rules at the end of `brand.css`; the markup keeps the build's `data-rv` values.
- **Section and page headings do not animate in** (client request, 11 December 2026). The build fades a heading up as one block (`.nh-h[data-rv="rise"]`); two rules at the end of `brand.css` switch that off, so a heading is simply there and the text under it does the moving. Its hand-drawn mark still draws itself. The hero headline and the Solutions banners keep their own entrances.
- **The Questions list opens and closes like the Products tabs on the home page** (client request, 11 December 2026): 0.7s on `cubic-bezier(.7,0,.2,1)` for the height, the answer's fade and the plus sign (the FAQ block in `site.js`, and a rule at the end of `brand.css`). If the Products timing in `.cp2 .cp-d` changes, change these with it.
- **The About videos hold their cover image before playing** (client request, 12 December 2026: picture first, then motion, as on the Solutions banners). The opening video keeps `autoplay` (with `preload="auto"`), so the browser starts it before any script runs; starting it from `site.js` was tried and was visibly late. Behind the loader (`html.ld-lock`) the `.ab-video` block stops it and restarts it from its first frame when the loader lifts; a video beside text plays once 15% of it is on screen (35% in the build), after a 0.3s beat the first time (1.5s and 0.7s felt late).
- **A Solutions video sits exactly on its photo** (client request, 12 December 2026): it gets the photo's focus point (`Blocks.tsx`), and the build's slow zoom on the photo (106% to 100% over 7s) is switched off, so neither moves (one rule at the end of `brand.css`; a matching zoom on the video was tried first and dropped as one effect too many). With "Video starts at" (`content-model.md`) the video is also held still on that moment while it fades in and starts to move only afterwards (`filmEnter` in `site.js`; `filmFade` there must stay a little longer than the fade in `brand.css`), so the hand-over from photo to video cannot be seen, even in a fast-moving shot. Such a banner has the class `sv-held`: its photo is looked at for 0.25s instead of 0.9s and the fade is 0.4s instead of 1.4s, because with two identical pictures the long fade only delayed the footage (it started about 3s after the banner arrived, now under 1s). A video without a start time plays as it fades, as in the build.
- **The text of an open robot card rises line by line** (client request, 14 December 2026), only where cards open on hover and not under reduced motion. The paragraph always has the width of a fully open card, so `site.js` (robot cards block) can cut it into `.pl > .pli` lines before the card opens (class `lr`, cut again after a resize); the rules at the end of `brand.css` raise the lines on `:hover`, starting 0.3s after the card begins to open, 80ms apart (50ms when there are more than six). On closing the text fades in 0.3s and the lines go back down once it is gone. Unlike the scroll reveals it plays on every hover, so keep it quick.
- **Split text starts as soon as its first line is in view** (12 December 2026): the line script has its own observer (threshold 0, 6% up from the bottom of the screen) for every text it splits, because the site's reveal observer waits for 12% of the element and a tall block such as "What we do" started late, leaving a hole under its title.
- **Buttons under a text come in with it** (client request, 12 December 2026). A `.ab-ctas[data-rv]` row that directly follows a revealed paragraph is shown by that paragraph's `.is-in` (two rules at the end of `brand.css`), and the line script sets its `--d` to one 80ms step after the last line starts; every `.ab-ctas[data-rv]` row fades over 0.7s on `ease`, the hero button's curve. The hero's own 1s and 0.3s wait were tried and felt slow next to the other scroll reveals. On its own trigger it arrived out of step.
- **Body text comes in line by line, like the hero's paragraph** (client request, 11 December 2026). The last block of `site.js` reads the lines each paragraph wraps to with a `Range` per word and rebuilds them as `.pl > .pli` (class `lx` on the block, `--i` numbered across it, `--st` 80ms a line or 50ms when there are more than six); `brand.css` raises the lines from behind their own edge on `.is-in`, and when the last line is in, the paragraph's own markup (links included) is put back. Short text that fades up with a section in the build (`p[data-rv="rise"]`, `.ab-txt-body[data-rv="rise"]`) moves as one block with the reveal observer. An article's text (`.pr-text`, `.pr-list`: paragraphs, the quote and its caption, and the small `h3` headings in a list) and the contact intro (`.ct-intro`) get `lxc` on the container, and every paragraph inside has its own observer, so each comes in as it is reached (client decision, 11 December 2026). The questions of the Questions list (`.faq-list summary > span`) and the names of the Products tabs on the home page (`.cp2 .cp-list .cp-tx`) come in the same way, 80ms apart, with their plus sign or arrow and the open item's text fading in, in place of the list's block fade, which looked sudden. A policy page and the answers are left alone.
- **Scroll reveals play on the home page too** (website fix, 11 December 2026). The build's safety net in `site.js` removes `html.js-rv` when nothing has revealed 1.5 seconds after load. On a page that opens on the hero nothing with `[data-rv]` is in view by then, so the home page never played its reveals (headings, the Solutions intro, the News card) while About Us did. The net now only trips when an element that should have revealed is on screen and has not.
- **The contact section has bottom padding** (client request, 11 December 2026): in the build the footer's top line touches the Send button, because sections there have no bottom padding and the footer has none at the top.

Both of these replace the same pattern in the build, worth knowing when something else "jumps": a `max-height` animated to a fixed number much larger than the content, which finishes early when opening and waits before moving when closing.

**After changing anything in `public/assets`, bump `V` in `src/components/Document.tsx`**, so browsers fetch the new file. It is the `?v=` on the stylesheet and script addresses.

## Fonts and tab icons

Since design v9.2 the public site uses only the brand fonts, bundled in `public/assets/fonts`: PP Mori (Extralight, Regular, Semibold) and PP Eiko Thin. `--mono` in `site.css` is PP Mori too (the small capital labels were IBM Plex Mono from Google Fonts before), and nothing is loaded from another site. The Inter files in the same folder are for the admin (`custom.scss`) and `/docs` (`docs.css`) only.

The tab icons are linked in `Document.tsx`: `/favicon.ico`, `/brand/favicon-32.png`, `/brand/favicon-16.png` and `/brand/apple-touch-icon.png`. `/brand/favicon.png` (the 192px one) is what the admin, `/docs` and the coming soon page use.

## Hooks the scripts read from the markup

| Attribute | Effect |
| --- | --- |
| `data-hl="<shape>"` plus `data-hl-c`, `-w`, `-h`, `-x`, `-y`, `-bold` | Draws a brand mark over the element. Normally produced by the headline field. |
| `data-rv="rise"` with `style="--d:<delay>"` | A one-shot reveal when scrolled into view (on the website a fade in place; `"open"` on media does nothing). `data-rv-stagger` on a parent staggers its children. |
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
| `at-foot` | The footer wordmark is in view. Nothing in the header reacts to it any more (the build hides the logo there in `v2.css`; `brand.css` keeps it visible). |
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
- Honour `prefers-reduced-motion`: the scripts read it once into `reduce` and skip motion. Checked across the four pages at desktop and phone width on 13 December 2026: with the setting on, nothing waits to be revealed (`js-rv` is never set, so no text is split or hidden), scrolling is the browser's own, Solutions shows its photographs, the About videos sit paused on their starting frame with a working Play button, Questions open at once and back to top jumps. The block at the very end of `brand.css` covers what the scripts cannot: it sets `--t-in` and `--t-move` to 0s (the plus sign and tab arrow turn at once), shows the phone menu's links without the slide, and stops the alert ping. Fades are kept on purpose; they are not movement.

## Admin branding

The admin is white-labelled as AD Robotics: the tab title and icons in `admin.meta`, the logo, icon and Help link in `src/components/admin`, and the colours and typeface in `src/app/(payload)/custom.scss`.

- **Themes.** `admin.theme: 'all'`: each person chooses Light or Dark on their Account screen, and the admin opens dark for anyone who has not chosen. Payload has no setting for a default (without its `payload-theme` cookie it follows the computer's setting), so `src/proxy.ts` gives a first visit to `/admin` that cookie, set to dark. Payload's third choice, Automatic, works by deleting the cookie, which the proxy would set back to dark on the next screen, so it is hidden in `custom.scss`. `custom.scss` sets the brand colours for both (`html[data-theme='dark']` and `html[data-theme='light']`). Sky Blue and Raw Amber are too pale as text on a light page, so text uses `--adr-accent-text` and `--adr-warn-text`, which are deeper shades on light. The logo and emblem are white artwork; the class `adr-art` shows them dark on the light theme. New admin styles should use Payload's `--theme-*` variables, not fixed brand colours, so they work in both.
- **Home screen.** `src/components/admin/Dashboard.tsx` replaces Payload's dashboard (`admin.components.views.dashboard`): a title, two shortcuts and three groups of link boxes. The only live figures are the count of new enquiries and a warning on Enquiry emails when nobody would be emailed. Several other layouts were tried and turned down; the list is in the component's comment. A new collection or global needs a box added there by hand.
- **Menu names.** The side menu shows each collection's and global's label; keep them short ("Menu", "Footer").
 The icons in `public/brand` were cut from the logo artwork.

## This documentation site

`/docs` is rendered from the Markdown in `docs/` by `src/lib/docs.ts` and `src/components/docs`. `docs/nav.json` is the table of contents. Images are served through `/docs/asset/...`, behind the same sign-in as the pages. See [Working on the project](contributing.md) for how to add a page.
