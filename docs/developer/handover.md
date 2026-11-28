# Handover

Read this page first. It says what the project is, where everything lives, what is still open, and why the main decisions were made.

## What this is

The AD Robotics marketing website: two designed pages (Home and About Us) plus any further pages editors create. It runs on **Payload CMS 3 inside Next.js 16**, with SQLite as the database.

It started as a hand-written static demo ("demo-dark-v7") built over several rounds of client feedback. That demo was converted to Payload so the client can edit the content. The design, the CSS and the behaviour scripts are the demo's, carried over unchanged; Payload supplies the content.

| | |
| --- | --- |
| Live address | https://adrobotics.gtechme.info |
| Admin | https://adrobotics.gtechme.info/admin |
| This documentation | https://adrobotics.gtechme.info/docs (sign-in required), or the `docs/` folder |
| Repository | https://github.com/gtechme/adrobotics-website |
| Hosting | Vercel, project `adrobotics-website` in the `clarel-gtech` team |

## Services and where the credentials are

No credential is stored in the repository. Each one lives in the service that issued it and in the Vercel project's environment variables.

| Service | Used for | Where to find it |
| --- | --- | --- |
| **Vercel** | Hosting, builds, environment variables | Project `adrobotics-website`. Settings → Environment Variables holds every production value. |
| **Turso** | Production database (hosted SQLite), region `aws-ap-south-1` (Mumbai) | Vercel → Storage → `adrobotics-website`. Sets `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. |
| **Vercel Blob** | Production photos and videos, public store `adrobotics-website-media` | Vercel → Storage. `BLOB_READ_WRITE_TOKEN` was added to the project by hand, see [Deployment](deployment.md). |
| **GitHub** | Source code and issues | `gtechme/adrobotics-website` |
| **Microsoft 365 (Graph)** | Sending enquiry emails | Not set up yet. The client is to supply the details, see [Contact form and email](contact-form.md). |
| **Greenhouse** | The job listing on About Us | Embedded from `boards.eu.greenhouse.io`, board `adrobotics`. Nothing to configure. |

To get a working local `.env` for a new developer, copy `.env.example` to `.env` and set a `PAYLOAD_SECRET`. Nothing else is needed locally, see [Local setup](setup.md).

The production tokens were shared in a chat session during setup. **Rotate the Turso token and the Blob read-write token at handover**, then update them in Vercel and redeploy.

## Open items

In rough order of importance.

1. **Enquiry emails are not live.** The code is finished and tested against a stand-in, but the Microsoft Graph credentials have not been supplied and nobody is listed under Enquiry emails. Enquiries are saved in the admin meanwhile. Steps are in [Contact form and email](contact-form.md).
2. **The site can be indexed by search engines.** There is no `robots.txt` and no noindex tag. If `adrobotics.gtechme.info` is a staging address, hide it or put it behind Vercel's protection before the real launch.
3. **Contact form rate limit.** It is kept in server memory, which does not hold across Vercel's serverless instances. Move it to Vercel Firewall rules or a shared store before launch.
4. **Page caching.** Pages are rendered on every request. With the functions next to the database this takes about 0.25 to 0.6 seconds. Caching with revalidation on publish would make it faster still.
5. **News article pages.** There are none. Home page cards link to each article's "Article link" or nowhere. The article body field exists so content can be written ahead.
6. **Terms and Privacy.** The footer links point to `#`. Create the pages in the admin (Page title and intro + Text sections) and point the links at them.
7. **Placeholder content.** News, social posts, Vision and Mission, and the team reel await client assets. The People section on About Us is switched off.
8. **A layout issue at about 800 pixels wide.** The home hero headline runs under the text and buttons on the right. It comes from the original CSS.
9. **Official emblem and favicon.** The icons in `public/brand` were cut from the logo file. Replace them if the client supplies proper ones.
10. **Preview deployments.** `BLOB_READ_WRITE_TOKEN` and `SITE_URL` are set for Production only, so preview deployments show broken media.

## Decisions and why

These were made deliberately. Check with the project owner before reversing one.

| Decision | Why |
| --- | --- |
| **Pages are built from blocks**, with `header` and `footer` as the only globals | The usual Payload shape, and it lets editors create new pages without a developer. |
| **Each block is a fixed design** | The design is bespoke and driven by scripts. A block's layout is not configurable, only its content. Script-driven blocks are limited to one per page. |
| **The original CSS and scripts are kept as plain files** in `public/assets`, not rewritten as React | The design was signed off round by round. Rewriting it would risk regressions for no visible gain. See [Front end](frontend.md) for the rules this imposes. |
| **Blocks list their items** (solutions, robots, posts, people, questions) instead of only pointing at a collection | Editors could not see or reorder the items from inside the page, which was confusing. |
| **The two product panels are not editable** (intelligence-layer diagram, command-and-control panel) | They are illustrations composed by the designer. Editable photos and boxes were built, judged confusing, and removed. Only each tab's name and text are editable. |
| **Drafts on pages, without autosave** | Drafts give a review step before publishing. Autosave was tried and removed: the preview reloads on every save, which is distracting while typing. |
| **Live preview reloads the frame** instead of updating in place | The scripts build on the rendered DOM, so a React re-render underneath them would undo their work. |
| **No form builder plugin** | There is one designed form with two fields and a custom rule. The plugin would add admin complexity for no gain. Revisit if more forms are needed. |
| **An enquiry is only a name and a company email** | By request. Which button the visitor pressed is not recorded. |
| **The visitor gets no confirmation email** | By request. They see a message on the form. |
| **Enquiry recipients are a separate setting**, not on the form's page section | Page content is public through the API and edited by content editors; where leads go is a management decision. |
| **Email through Microsoft Graph** | The client's choice. |
| **The preloader plays on arrival and reload only** | Replaying it on every return to Home felt slow. |
| **SQLite everywhere** (file locally, Turso in production) | No local setup, and enough for a marketing site. Postgres remains an easy switch. |
| **Functions run in Mumbai (`bom1`)** | Next to the database. With the default region pages took 3.5 to 4.5 seconds. |
| **The admin is branded as AD Robotics** and always dark | By request. |
| **Admin wording is plain language** | Editors are not developers. See [Content model](content-model.md) for the conventions. |

## Where to look next

- New to the code: [Architecture](architecture.md), then [Local setup](setup.md).
- Changing content structure: [Content model](content-model.md).
- Touching markup, CSS or scripts: [Front end](frontend.md).
- Shipping a change: [Deployment](deployment.md) and [Working on the project](contributing.md).
- Something broke: [Troubleshooting](troubleshooting.md).
- What editors are told: the [User guide](../user-guide/getting-started.md).
- What the client agreed, round by round: `CHANGELOG.md` at the repository root.
