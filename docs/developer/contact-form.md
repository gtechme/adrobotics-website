# Contact form and email

## The flow

```
Visitor presses Send
      │  site.js checks the fields in the browser and reads the CAPTCHA token
      ▼
POST /api/contact-submissions/submit      (src/collections/ContactSubmissions.ts)
      │  1. hidden trap field filled in?            → answer "ok", store nothing
      │  2. more than 5 from this address in 10 min? → 429
      │  3. CAPTCHA token confirmed by Cloudflare?    → 400 if not
      │  4. clean the text, create the enquiry (the server repeats the company-email check)
      ▼
afterChange hook
      │  read the recipients from the enquiry-settings global
      │  send the notification through the email adapter
      │  record the outcome on the enquiry ("notification" field)
      ▼
{ ok: true }  →  the form shows its success message
```

A mail failure never fails the submission: the enquiry is already saved, and the visitor still sees the success message.

## What the visitor sees while it sends

- The Send button keeps its size, shows a small spinning ring in place of its label and cannot be pressed again (`.is-busy`, styled at the end of `brand.css`). With reduced motion the ring is a still "Sending…". The status line says "Sending" for screen readers only (`.ct-status.busy`).
- If the CAPTCHA has no token yet, the loader stays and the enquiry is sent as soon as the token arrives, so nobody presses Send twice. It gives up after 12 seconds.
- If Cloudflare wants the visitor to tick its box, the status line asks for that, and the enquiry is sent once they have (up to two minutes).
- If the CAPTCHA fails outright, the visitor is told the security check could not load. The usual cause is a hostname that is not on the widget's list in Cloudflare (error 110200 in the browser console): every address the form is used on must be listed there, including `adrobotics.com` before launch.

The script learns what the widget is doing from `window.ctCaptcha`, which three small callbacks keep up to date. They are an inline script in the Contact block, next to the widget, so they exist before Turnstile starts; the widget names them in its `data-callback`, `data-error-callback` and `data-before-interactive-callback` attributes.

## Pieces

| Piece | Where |
| --- | --- |
| Form markup and messages | `Contact` in `src/components/Blocks.tsx`; messages are on the block's Form tab and reach the script as `data-success` and `data-error` |
| Browser-side checks and submit | The "contact form" block in `public/assets/js/site.js` |
| Endpoint, rate limit, trap field, hook | `src/collections/ContactSubmissions.ts` |
| CAPTCHA check | `src/lib/turnstile.ts` |
| Recipients, subject and the recipient domain rule | The `enquiry-settings` global (`src/globals/EnquirySettings.ts`), readable only when signed in |
| The email's wording and design | `src/email/enquiry.ts` |
| Sending | `src/email/graph.ts` |
| Refused email providers | `src/lib/freeMail.ts`, mirrored in `site.js` |

The collection's own create access is signed-in only, so the endpoint is the only public way to create an enquiry.

By decision, an enquiry holds a name, a company email and an optional message (added with design v9.1, 11 December 2026), plus a status (New, Replied, Closed) and the email outcome. The visitor receives no email. The message is part of the notification email when there is one, with its line breaks.

## The email's design

The notification has a black header (the emblem and the name, with a Sky Blue rule under it), a light Cloud White panel for the details, a black band under it, and one line of small print, all on a neutral light grey surround. There is no link to the admin in it, by request: the reader replies to the email to answer the visitor. A fully dark version was tried first and judged too black for a mail app.

It is built for mail apps, not browsers: tables for layout, every style inline, and Inter falling back to Arial, because Outlook ignores most CSS and no mail app loads the site's fonts.

**The black bands are pictures, on purpose.** In dark mode the Gmail app recolours an email itself: black backgrounds turn light and white text turns dark. It never recolours pictures. So the header is one picture of the emblem and the name on black (`public/brand/email-header.png`, 560 x 70 at double size), and the band under the panel is a black pixel stretched wide. The light panel and its text are ordinary HTML, which Gmail turns dark in dark mode; that reads fine. Do not turn the header back into text on a black background.

The pictures are not loaded from the site. They travel inside the email as inline attachments (`cid:adr-header`, `cid:adr-ink`), from `src/email/images.ts`, which holds them as base64. That way they show in Outlook without "download pictures", and on Staging, whose address is not public. If the header picture changes, regenerate that module from it. `graphMessage` in `src/email/graph.ts` turns each attachment into a Graph file attachment.

Microsoft Graph takes one body, so the HTML is what is sent. The plain-text version the function also returns is only used if the HTML is ever missing.

## Security controls

These were confirmed to the client's IT security team (Unify Group) in November 2026. Keep them true, and tell the client before changing one.

| Control | How it is met |
| --- | --- |
| The app can only send from one mailbox | The site only ever sends from `MAIL_FROM`. On the client's side the app registration is restricted to that mailbox. |
| No redirect URI | None is used. The client-credentials flow does not need one. |
| Certificate authentication | Supported and preferred. A client secret is used only when no certificate is configured. |
| Visitors cannot choose the recipient | The endpoint accepts a name, an email and a message only. Recipients are read on the server from the `enquiry-settings` global, which the public cannot read. |
| Recipients limited to company addresses | `ENQUIRY_RECIPIENT_DOMAINS` restricts what a signed-in admin can enter, and addresses outside it are dropped at send time. |
| The visitor's address is never the sender | It is used as Reply-To only. |
| No email to the visitor | None is sent. They see a message on the form. |
| Input validation and sanitising | Message (optional): control characters removed, line breaks kept (two in a row at most), spaces collapsed, 2,000 characters at most; it is only ever shown as plain text, HTML-escaped in the email. Name: control characters and line breaks removed, whitespace collapsed, 200 characters at most. Email: validated as an address, 320 characters at most, personal providers refused (unless `CONTACT_ALLOW_PERSONAL_EMAIL` is set; see below). The email is built as structured data for Graph (no raw headers, so no header injection) and every value is escaped in its HTML. Database access is parameterised. |
| CAPTCHA | Cloudflare Turnstile, checked on the server, when its keys are set. |
| Rate limiting | Five enquiries per ten minutes per visitor address, stored in the database so it holds across server instances. A hidden trap field catches simple bots. |

One thing the client was told: the same mailbox also sends **password-reset emails to website admin users**, because the adapter is Payload's email adapter. Those go to admins, never to visitors.

## Setting up Microsoft Graph

Email is sent as an application through the client's Microsoft 365:

1. A token is requested for the app (client-credentials flow). The site proves who it is with a certificate, or with a client secret if no certificate is set.
2. The message is posted to `/users/{mailbox}/sendMail`.

### With a certificate (preferred)

We generate the key pair, so the private key never leaves us. The client only receives the public certificate.

1. Run `sh scripts/make-graph-certificate.sh`. It writes `.secrets/graph-mail.key` (private) and `.secrets/graph-mail.cer` (public), both ignored by git, and prints the thumbprint and expiry date.
2. Send **only** `graph-mail.cer` to the client's Microsoft 365 administrator.
3. They register the application (single tenant, no redirect URI), upload the certificate under **Certificates & secrets → Certificates**, add the Microsoft Graph **application** permission `Mail.Send`, grant admin consent, and restrict the app to the sending mailbox.
4. They send back the tenant ID, the application (client) ID and the sending mailbox address. The thumbprint Microsoft shows must match the one the script printed.
5. Set the variables on Vercel and redeploy.

| Variable | Value |
| --- | --- |
| `GRAPH_TENANT_ID` | The tenant ID |
| `GRAPH_CLIENT_ID` | The application (client) ID |
| `GRAPH_CERT_PRIVATE_KEY` | The whole contents of `graph-mail.key`, including the BEGIN and END lines |
| `GRAPH_CERT_THUMBPRINT` | The SHA-1 thumbprint (40 hex characters; colons are ignored) |
| `MAIL_FROM` | The sending mailbox address |
| `MAIL_FROM_NAME` | Optional display name |

The certificate expires (two years by default). Put the expiry date in a calendar: make a new one, have the client upload it, then switch the two variables. Store the private key somewhere safe besides Vercel, such as the team's password manager; if it is lost, a new certificate is needed.

### With a client secret

If the client prefers a secret, set `GRAPH_CLIENT_SECRET` instead of the two certificate variables. If both are set, the certificate is used.

### Then

Add the recipients in the admin under **Enquiries → Enquiry emails** and send a test enquiry. Its **Notification email** field should read **Sent**.

Until the app, the mailbox and one way of authenticating are set, nothing is sent: each message is written to the server log, and enquiries are marked "Not sent: email is not set up on the server yet".

## Setting up the CAPTCHA

The form uses [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/). It runs out of sight and only shows a check when Cloudflare is unsure about a visitor (`data-appearance="interaction-only"`).

1. In a Cloudflare account, create a Turnstile widget for the site's hostname (Managed mode).
2. Set `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` on Vercel and redeploy.

With either missing, the form works without the CAPTCHA, which is how local development runs. To test locally, start the dev server with Cloudflare's test keys: site key `1x00000000000000000000AA` and secret `1x0000000000000000000000000000000AA` always pass.

## Company emails only

The form refuses personal and free mail providers (the list is in `src/lib/freeMail.ts`, mirrored in `site.js`), in the browser and again on the server.

`CONTACT_ALLOW_PERSONAL_EMAIL=1` switches the rule off: the server accepts any valid address and puts `data-any-email` on the form, which tells `site.js` to skip its own check. Remove the variable and redeploy to switch the rule back on. It is set on Production and Staging since 4 December 2026, at GTECH's request, "for now". The rule is one of the controls confirmed to the client's IT security team, so tell them it is off, and switch it back on before launch unless they agree otherwise.

## Restricting recipients

Set `ENQUIRY_RECIPIENT_DOMAINS` to a comma-separated list, for example `adrobotics.com,unifygroup.ai`. The admin then refuses any other address under Enquiry emails, and an address outside the list is skipped when sending. Empty means no restriction.

## Testing

`tests/int/graph-mail.int.spec.ts` covers the adapter with `fetch` stubbed: configuration detection, certificate preferred over secret, the signed assertion (header, claims and a signature that verifies), the sign-in and send requests, and error handling. It has not been run against the real Microsoft service, so do one live test after the credentials arrive.

```
pnpm exec vitest run --config ./vitest.config.mts tests/int/graph-mail.int.spec.ts
```

Payload builds the email adapter once at start-up. Restart the dev server after changing the adapter or its variables.

## Known limits

- **The rate limit is "read, then write"**, so a burst of simultaneous requests can slip one or two past it. For a hard limit at the edge, add a Vercel Firewall rate-limit rule on `/api/contact-submissions/submit` as well.
- **The CAPTCHA is off until its keys are set.** Check the live form after setting them.
- **The success message's colour** is light Sage (`.ct-status.ok` in `brand.css`); errors are light Raw Amber.

## The message box

The message box keeps the design's height (`min-height:200px` in `brand.css`) and grows with the text past that, up to 320px, then scrolls (13 December 2026; a three-line start was tried and reverted the same day). The growing is the `grow` function next to the wheel handling at the end of `site.js`; it also runs when the form is reset after a successful send. There is no resize handle. Name and Company email carry a "· required" tag in the same style (hidden from screen readers, which already announce the field as required). The message label reads "Message · optional": the dot is added in CSS (`.fld > span em::before`), the word is in `Blocks.tsx`. The three fields have placeholders, "Your full name", "Your company email" and "How can we help?" (agreed 14 December 2026), written in `Blocks.tsx` and shown at 38% white by the design build's own rule in `v2.css`.

## Messages the visitor sees

A problem with a field is said under that field (14 December 2026), not beside the button. Each required field has an empty `<small class="fld-err">` slot in `Blocks.tsx`, tied to its input with `aria-describedby`; `site.js` fills it on Send (`why` picks the wording, `say` writes it) and clears it as soon as the field is valid again while typing. A message fades in over `--t-quick` (0.3s) while the form eases open under it (`fldErrIn` in `brand.css`); it leaves at once. With reduced motion it only fades.

| Problem | Message |
| --- | --- |
| Name empty | Enter your name |
| Email empty | Enter your company email |
| Email not a complete address (`jane`, `jane@company`, `jane@company.c`) | Enter a valid email address |
| Personal address (Gmail and similar), unless that rule is switched off | Use your company email address |

The line beside the button (`#ctStatus`) is for the whole form only: the thank-you, "could not be sent", the server's own refusal, and the security check. The thank-you and the failures carry a small mark (CSS mask in `brand.css`) so they do not rely on colour. They fade in over the same 0.3s (`fldErrFade`). "Please complete the highlighted fields." remains only as a fallback for a field that has no slot.

A complete address means `something@domain.tld` with an ending of two characters or more (14 December 2026). The browser's own check accepts `name@company`, and the server's custom check had replaced Payload's format check, so such an address used to be saved. The rule is `isEmail` in `src/lib/freeMail.ts` (used by the collection) and the same pattern in `site.js`; keep the two in step. `tests/int/email-rule.int.spec.ts` covers it.
