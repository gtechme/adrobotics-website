# Contact form and email

## The flow

```
Visitor presses Send
      │  site.js checks the fields in the browser
      ▼
POST /api/contact-submissions/submit      (src/collections/ContactSubmissions.ts)
      │  1. hidden trap field filled in?  → answer "ok", store nothing
      │  2. more than 5 from this address in 10 minutes?  → 429
      │  3. create the enquiry (the server repeats the company-email check)
      ▼
afterChange hook
      │  read the recipients from the enquiry-settings global
      │  send the notification through the email adapter
      │  record the outcome on the enquiry ("notification" field)
      ▼
{ ok: true }  →  the form shows its success message
```

A mail failure never fails the submission: the enquiry is already saved, and the visitor still sees the success message.

## Pieces

| Piece | Where |
| --- | --- |
| Form markup and messages | `Contact` in `src/components/Blocks.tsx`; messages are on the block's Form tab and reach the script as `data-success` and `data-error` |
| Browser-side checks and submit | The "contact form" block in `public/assets/js/site.js` |
| Endpoint, rate limit, trap field, hook | `src/collections/ContactSubmissions.ts` |
| Recipients and subject | The `enquiry-settings` global (`src/globals/EnquirySettings.ts`), readable only when signed in |
| The email's wording | `src/email/enquiry.ts` |
| Sending | `src/email/graph.ts` |
| Refused email providers | `src/lib/freeMail.ts`, mirrored in `site.js` |

The collection's own create access is signed-in only, so the endpoint is the only public way to create an enquiry.

By decision, an enquiry holds only a name and a company email, plus a status (New, Replied, Closed) and the email outcome. The visitor receives no email.

## Setting up Microsoft Graph

Email is sent as an application through the client's Microsoft 365:

1. A token is requested with the app's id and secret (client-credentials flow).
2. The message is posted to `/users/{mailbox}/sendMail`.

**What the client's Microsoft 365 administrator needs to do**

1. In Microsoft Entra, register an application.
2. Give it the Microsoft Graph **application** permission `Mail.Send` and grant admin consent.
3. Create a client secret.
4. Decide the mailbox the emails are sent from. It must be a real or shared mailbox in the tenant.
5. Recommended: restrict the application to that one mailbox with an application access policy, since `Mail.Send` otherwise allows sending as any mailbox.

**What to set on Vercel**

| Variable | Value |
| --- | --- |
| `GRAPH_TENANT_ID` | The tenant ID |
| `GRAPH_CLIENT_ID` | The application (client) ID |
| `GRAPH_CLIENT_SECRET` | The client secret |
| `MAIL_FROM` | The sending mailbox address |
| `MAIL_FROM_NAME` | Optional display name |

Redeploy afterwards. Then add the recipients in the admin under **Enquiries → Enquiry emails** and send a test enquiry. Its **Notification email** field should read **Sent**.

Until all four required variables are set, nothing is sent: each message is written to the server log, and enquiries are marked "Not sent: email is not set up on the server yet".

The adapter is also Payload's email adapter, so password-reset emails go the same way.

## Testing

`tests/int/graph-mail.int.spec.ts` covers the adapter with `fetch` stubbed: configuration detection, the message shape, the sign-in and send requests, and error handling. It has not been run against the real Microsoft service, so do one live test after the credentials arrive.

```
pnpm exec vitest run --config ./vitest.config.mts tests/int/graph-mail.int.spec.ts
```

Payload builds the email adapter once at start-up. Restart the dev server after changing the adapter or its variables.

## Known limits

- **The rate limit is in memory**, per server instance. On Vercel, instances come and go, so it is not reliable there. Replace it with a Vercel Firewall rate-limit rule on `/api/contact-submissions/submit`, or a shared store, before launch.
- **Spam protection is light**: the trap field and the rate limit. Add Cloudflare Turnstile or Vercel BotID if spam gets through.
- **The success message's colour** is light Sage (`.ct-status.ok` in `brand.css`); errors are light Raw Amber.
