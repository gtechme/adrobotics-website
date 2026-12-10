# Handover

Read this page first. It says what the project is, where everything lives, what is still open, and why the main decisions were made.

## What this is

The AD Robotics marketing website: two designed pages (Home and About Us) plus any further pages editors create. It runs on **Payload CMS 3 inside Next.js 16**, with SQLite as the database.

It started as a hand-written static demo ("demo-dark-v7") built over several rounds of client feedback. That demo was converted to Payload so the client can edit the content. The design, the CSS and the behaviour scripts are the demo's, carried over unchanged; Payload supplies the content.

The design kept moving after the conversion. On 11 December 2026 the site was brought up to the approved build **"demo-dark-v9.1"** (four rounds later): new fonts, hero, Solutions, Products, footer, phone menu and About Us. The old layout was replaced, not kept beside the new one: sections and fields the new design does not use were deleted from the admin and the database. How to take the next build is in [Front end](frontend.md#taking-a-new-design-build).

| | |
| --- | --- |
| Live address | https://www.adrobotics.com (`adrobotics.com` redirects to it) and https://adrobotics.gtechme.info. Both show the coming soon page until launch; sign in at `/admin` to see the full site. |
| Staging | https://staging.adrobotics.com, behind Vercel sign-in. A separate environment with its own database and media, see [Deployment](deployment.md#environments). |
| Admin | https://adrobotics.gtechme.info/admin |
| This documentation | https://adrobotics.gtechme.info/docs (sign-in required), or the `docs/` folder |
| Repository | https://github.com/gtechme/adrobotics-website |
| Hosting | Vercel, project `adrobotics-website` in the `clarel-gtech` team |

## Services and where the credentials are

No credential is stored in the repository. Each one lives in the service that issued it and in the Vercel project's environment variables.

| Service | Used for | Where to find it |
| --- | --- | --- |
| **Vercel** | Hosting, builds, environment variables | Project `adrobotics-website`. Settings → Environment Variables holds every production value. |
| **Turso** | The databases (hosted SQLite), region `aws-ap-south-1` (Mumbai): one for production, one for staging | Vercel → Storage → `adrobotics-website` and `adrobotics-website-staging`. Each sets `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` for its own environment. |
| **Vercel Blob** | Photos and videos, public stores `adrobotics-website-media` (production) and `adrobotics-website-media-staging` | Vercel → Storage. `BLOB_READ_WRITE_TOKEN` was added to the project by hand, see [Deployment](deployment.md). |
| **GitHub** | Source code and issues | `gtechme/adrobotics-website` |
| **Microsoft 365 (Graph)** | Sending enquiry emails | Set up on 3 December 2026 on Production and Staging: the client's IT (Unify Group) registered the app, restricted to the shared mailbox `webmaster@adrobotics.com`; we hold the certificate's private key (expires 27 November 2028). See [Contact form and email](contact-form.md). |
| **Cloudflare Turnstile** | The contact form's CAPTCHA | Not set up yet. Needs a widget in a Cloudflare account. |
| **Greenhouse** | The client's job board | Only linked to ("Join us" in the menu and on About Us): `https://job-boards.eu.greenhouse.io/adrobotics`. The embedded listing was removed with design v9.1. |

To get a working local `.env` for a new developer, copy `.env.example` to `.env` and set a `PAYLOAD_SECRET`. Nothing else is needed locally, see [Local setup](setup.md).

The production tokens were shared in a chat session during setup. **Rotate the Turso token and the Blob read-write token at handover**, then update them in Vercel and redeploy.

## Open items

In rough order of importance.

1. **Enquiry emails can be sent, but nobody receives them yet.** The mail variables are set on Production and Staging, and a test message sent with the site's mail code through `webmaster@adrobotics.com` was accepted by Microsoft on 3 December 2026. Still to do: add the recipients under Enquiries → Enquiry emails (nobody is listed, so enquiries are only saved in the admin), set `ENQUIRY_RECIPIENT_DOMAINS` on Vercel, check that `adrobotics.com` and `www.adrobotics.com` are on the CAPTCHA widget's hostname list in Cloudflare (the form cannot send from an address that is not), and send one enquiry through the form to see its Notification email field read Sent. Staging now sends real email too. The form's company-email rule is switched off on both environments for now (`CONTACT_ALLOW_PERSONAL_EMAIL=1`); it was one of the controls confirmed to the client's IT, so tell them, and switch it back on before launch unless they agree otherwise. The client's IT security team (Unify Group) chose Microsoft Graph with a single dedicated mailbox and asked five security questions; the answers are the "Security controls" table in [Contact form and email](contact-form.md).
2. **The site can be indexed by search engines.** There is no `robots.txt` and no noindex tag. If `adrobotics.gtechme.info` is a staging address, hide it or put it behind Vercel's protection before the real launch.
3. **The form's CAPTCHA is built but switched off** until a Cloudflare Turnstile widget is created and its two keys are set on Vercel. The rate limit now lives in the database and holds across instances; a Vercel Firewall rule on the endpoint would add a hard limit at the edge.
4. **Page caching.** Pages are rendered on every request. With the functions next to the database this takes about 0.25 to 0.6 seconds. Caching with revalidation on publish would make it faster still.
5. **News article pages.** There are none. Home page cards link to each article's "Article link" or nowhere. The article body field exists so content can be written ahead.
6. **Terms and Privacy.** The footer links point to `#`. The client is to supply the privacy policy (the v9.1 design notes mention a `privacy.html`, but it was not in the build). When it arrives, create the page in the admin (Page opening + Text sections) and point the footer's Legal links at it.
7. **Placeholder content.** The one news article has no page to link to, and the social posts are examples. "Follow us" is switched off on Home (tick box on the section) by client request of 10 December 2026.
7a. **Production and Staging still hold the old content until the new content is loaded.** The v9.1 code needs its migration (runs by itself on deploy) and then `pnpm seed:replace` against each environment, see [Deployment](deployment.md#replacing-the-content-with-the-seed). Between the two steps the site shows old content in the new layout, with empty taglines and no About videos. Do both in one sitting, Staging first.
8. **Check the hero between 760 and 1300 pixels wide.** The v7 build needed a fix there (the headline ran under the text on the right). The v9.1 styles replaced that fix; it looked right at 1440 and at phone width on 11 December, the widths between were not checked one by one.
9. **Official emblem and favicon.** The icons in `public/brand` were cut from the logo file. Replace them if the client supplies proper ones.
10. **Preview deployments do not work**, by design: only Production and Staging have a database. Switch them off in Vercel's Git settings if the failed builds are a nuisance.
11. **The client's DNS is done.** The client's IT added the records on 4 December 2026 and `adrobotics.com`, `www` and `staging` were verified in Vercel the same day. Nothing left to do; the records are listed in [Deployment](deployment.md#the-dns-records).
12. **Staging asks for a Vercel sign-in**, on `staging.adrobotics.com` too: Vercel protects a custom environment's domain like a preview, even under "all except custom domains". The protection was switched off for a short time on 4 December 2026 to make Staging public, then switched back on by request. To show Staging to someone without a Vercel account in the team, use a share link, or switch Vercel Authentication off (Settings → Deployment Protection), which also opens every `vercel.app` address. Staging and all `vercel.app` addresses send `X-Robots-Tag: noindex, nofollow` (`next.config.ts`) either way.
13. **At launch:** remove `COMING_SOON_HOSTS` from Production, set Production's `SITE_URL` to `https://www.adrobotics.com`, and redeploy.

### Coming soon page

A copy of the holding page the client already had on `adrobotics.com` (earth at night, "AD Robotics", "Coming Soon"), recreated here at the request of the client's director so the domain can be moved to this project before launch. An earlier version built from the home hero was replaced by it; it is in the git history (`d3790d4`, `fcf5d5e`) if wanted again. The photograph came from the original page; its source and licence were not supplied.

## Decisions and why

These were made deliberately. Check with the project owner before reversing one.

| Decision | Why |
| --- | --- |
| **Pages are built from blocks**, with `header` and `footer` as the only globals | The usual Payload shape, and it lets editors create new pages without a developer. |
| **Each block is a fixed design** | The design is bespoke and driven by scripts. A block's layout is not configurable, only its content. Script-driven blocks are limited to one per page. |
| **The original CSS and scripts are kept as plain files** in `public/assets`, not rewritten as React | The design was signed off round by round. Rewriting it would risk regressions for no visible gain. See [Front end](frontend.md) for the rules this imposes. |
| **Blocks list their items** (solutions, robots, posts, people, questions) instead of only pointing at a collection | Editors could not see or reorder the items from inside the page, which was confusing. |
| **The two product panels are not editable** (intelligence-layer diagram, command-and-control panel) | They are illustrations composed by the designer. Editable photos and boxes were built, judged confusing, and removed. Only each tab's name and text are editable. |
| **The hero photo is not editable** | Design v9.1 replaced the layered robot-and-hand hero with one photograph that the layout is cut around. |
| **A new design replaces the old one completely** | By request (11 December 2026): the admin should show only what the current layout uses. Careers, Text with cards and Text with picture sections, the hero video button, the office line on the contact section and the footer's legal line were deleted, with their data. |
| **The header hides completely when the footer is in view**, logo included | Decided before v9.1 and confirmed on 11 December 2026, although the v9.1 build shows the logo again there. |
| **Drafts on pages, without autosave** | Drafts give a review step before publishing. Autosave was tried and removed: the preview reloads on every save, which is distracting while typing. |
| **Live preview reloads the frame** instead of updating in place | The scripts build on the rendered DOM, so a React re-render underneath them would undo their work. |
| **No form builder plugin** | There is one designed form with three fields and a custom rule. The plugin would add admin complexity for no gain. Revisit if more forms are needed. |
| **An enquiry is a name, a company email and an optional message** | The message was added with design v9.1 (confirmed 11 December 2026); until then an enquiry was only a name and an email, by request. Which button the visitor pressed is not recorded. |
| **The visitor gets no confirmation email** | By request. They see a message on the form. |
| **Enquiry recipients are a separate setting**, not on the form's page section | Page content is public through the API and edited by content editors; where leads go is a management decision. |
| **Email through Microsoft Graph, with a certificate** | The client's choice. Their security team asked for certificate authentication over a client secret, one dedicated mailbox, and no redirect URI. |
| **Cloudflare Turnstile as the CAPTCHA**, shown only when needed | The client's security team required a CAPTCHA. Turnstile is free, privacy-friendly and does not change the form's design. |
| **Enquiry recipients can be limited to company domains** | So a signed-in admin cannot point enquiries at an outside mailbox. |
| **The preloader plays on arrival and reload only** | Replaying it on every return to Home felt slow. |
| **SQLite everywhere** (file locally, Turso in production) | No local setup, and enough for a marketing site. Postgres remains an easy switch. |
| **Functions run in Mumbai (`bom1`)** | Next to the database. With the default region pages took 3.5 to 4.5 seconds. |
| **The admin is branded as AD Robotics**, in light or dark as each person chooses (dark unless they choose), with its own home screen | By request. It was dark only until December 2026. |
| **Admin wording is plain language** | Editors are not developers. See [Content model](content-model.md) for the conventions. |

## Where to look next

- New to the code: [Architecture](architecture.md), then [Local setup](setup.md).
- Changing content structure: [Content model](content-model.md).
- Touching markup, CSS or scripts: [Front end](frontend.md).
- Shipping a change: [Deployment](deployment.md) and [Working on the project](contributing.md).
- Something broke: [Troubleshooting](troubleshooting.md).
- What editors are told: the [User guide](../user-guide/getting-started.md).
- What the client agreed, round by round: `CHANGELOG.md` at the repository root.
