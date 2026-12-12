# Troubleshooting

Problems that actually happened on this project, and what fixed them.

## Local development

### Payload refuses to install or start: unsupported Node version

Payload needs Node 22.23.5 or newer. Install a newer Node, or put one first on the path for this project:

```
export PATH=/opt/homebrew/opt/node@22/bin:$PATH
```

### `pnpm install` reports "Ignored build scripts"

pnpm 11 reads build approvals from `pnpm-workspace.yaml`. `esbuild`, `sharp` and `unrs-resolver` are approved there under `allowBuilds`. Add any new package that needs a build step.

### The dev server hangs, or fails with `index ... already exists`

A schema change made Payload rebuild an existing table and the automatic update stopped half way. Rebuild the local database from the old one: see "Warning: automatic updates on the local file" in [Deployment](deployment.md). The copy script fills a new required field with an empty value and says so; fill those in afterwards, or run `pnpm seed:replace`.

The same error appears if a `payload run` script starts while the dev server is applying a schema change. Let the dev server finish first.

### A `payload run` script does nothing and prints nothing

The runner exits as soon as the file has been imported. `await` the work at the top level of the script.

### The build fails with "Export importMap doesn't exist"

A dev server was running during the build and rewrote the admin import map while the build was reading it. Stop the dev server and build again.

### Email adapter changes have no effect

Payload builds the email adapter once at start-up. Restart the dev server.

### A page shows the old CSS or script

Bump `V` in `src/components/Document.tsx`.

## Front end

### A script's changes disappear, or a mark, feed or tab stops working after a change

Something caused React to re-render the markup under the scripts. Check that you did not add `next/link`, `router.refresh()`, or a client component that re-renders part of a page. See the rules in [Front end](frontend.md).

### A video does not autoplay

`muted` is missing from the rendered `<video>`. React omits it on the server; write the tag as an HTML string, as the solution and robot cards do.

### The page will not scroll while the pointer is over a box

The box has `data-lenis-prevent`, which tells the smooth scrolling to leave the wheel to that element, and `v2.css` stops the scroll passing on to the page. Fine for a box that is always full; for one that is often empty, keep the attribute only while it can scroll, as the last block of `site.js` does for the contact form's Message box.

### The page stays black after loading

Only `loader.js` lifts the loader. Since design v9.1 the inline gate in `PageView.tsx` lifts it anyway after 6.5 seconds or after a script error, so a black page that never clears means the gate itself did not run. Check the browser console and that the page has a Hero section.

### The news story is a thin line on a wide screen

The rule that gives the desktop News grid its height is missing. It is in the "Website (CMS) additions" at the end of `brand.css`, and has to be put back after taking a new design build. See [Front end](frontend.md#taking-a-new-design-build).

### A migration fails on deploy with "Cannot add a NOT NULL column" or "no such column"

The generated migration was not corrected by hand. See "Changing the database structure" in [Deployment](deployment.md). The statements before the failing one have already run: fix the migration so it can continue from there, or restore the database from Turso's point-in-time backup and deploy again.

### The loader lifts onto the middle or bottom of the page

Fixed: the loader gate now scrolls to the top whenever the loader plays. If it returns, check `LOADER_GATE` in `src/components/PageView.tsx`.

### The preview frame is blank or shows "not found"

`/preview/<slug>` answers signed-in users only. Sign in to the admin in the same browser. A page that has never been saved since drafts were enabled has no draft yet; the code falls back to the page itself.

## Deployment

### The deployment fails right after install, with no build output

`pnpm ci` and `pnpm deploy` are built-in pnpm commands. A script with one of those names never runs. The build script is `build:production` and is called with `pnpm run`.

### Pages take several seconds to respond

The functions are not running next to the database. Check `x-vercel-id`: the second region code should be `bom1`. See "Region" in [Deployment](deployment.md).

### Uploading media fails with "Cannot use public access on a private store"

The Blob store was created as private. Create a public one; access cannot be changed afterwards.

### Uploading media fails with "no such column: _objectkey"

The Blob adapter adds columns to `media`. They are in the structure through `alwaysInsertFields` and the `media_storage_fields` migration. If you see this, a migration has not been applied.

### Uploads from the live admin are not stored

`BLOB_READ_WRITE_TOKEN` is missing or was revoked. The adapter needs it; see [Deployment](deployment.md).

### Edits or enquiries vanish after a deploy

"Create database branch for deployment" is on for Production in the Turso connection. Turn it off.

### Connection timeouts when running a script against Turso

Transient. Run it again.

## Contact form and email

### The form says "We could not confirm you are not a robot"

The CAPTCHA token was missing or refused. Check that `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` belong to the same widget and that the widget's hostname list includes the site's address.

### Sign-in to Microsoft fails with `AADSTS700027` or "invalid client assertion"

The certificate does not match. `GRAPH_CERT_THUMBPRINT` must be the thumbprint of the certificate uploaded to the app registration, and `GRAPH_CERT_PRIVATE_KEY` must be the key that certificate was made from. Also check the certificate has not expired.

### Sending fails with `ErrorAccessDenied`

The app is not allowed to send from `MAIL_FROM`: either admin consent for `Mail.Send` is missing, or the app is restricted to a different mailbox.

### An address is refused under Enquiry emails

`ENQUIRY_RECIPIENT_DOMAINS` is set and the address is outside it.

## Admin

### An editor's change to a page is not on the site

Pages have drafts. The change was saved as a draft and not published. Press **Publish changes**.

### "… can only be used once on a page"

The section relies on a fixed id or a script. Remove the extra copy. The list is `oncePerPage` in `src/blocks/index.ts`.

### An enquiry's Notification email says "Not sent"

Either the Microsoft Graph variables are not set, or nobody is listed under Enquiry emails. See [Contact form and email](contact-form.md).
