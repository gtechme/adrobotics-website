/**
 * A shared password in front of the whole site, for Staging: reviewers get one address and one password and need no
 * Vercel account. It is on wherever SITE_PASSWORD is set (Staging only; never Production) and off everywhere else.
 * `src/proxy.ts` asks for it before any page, the admin and the API; see "Staging password" in
 * docs/developer/deployment.md.
 *
 * The browser is given a cookie holding a hash of the password, never the password itself. Changing the password in
 * Vercel changes the hash, so everyone is asked again.
 */
export const ACCESS_COOKIE = 'adr-site-access'
export const ACCESS_PATH = '/site-access'
export const ACCESS_DAYS = 30

export const sitePassword = (): string => (process.env.SITE_PASSWORD || '').trim()

/** What the cookie holds for a given password. */
export async function accessToken(password: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`adr-site-access:${password}`))
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Compares two strings without stopping at the first difference. */
export function sameText(a: string, b: string): boolean {
  let diff = a.length ^ b.length
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  return diff === 0
}

/** Where to send the visitor after the password: a page of this site only, never another site or the form itself. */
export function safeNext(next: string | null | undefined): string {
  const path = String(next || '')
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\') || path.startsWith(ACCESS_PATH)) return '/'
  return path
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The page that asks for the password. It stands alone: no script, no file of the site. */
export function accessPage(next: string, wrong = false): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>AD Robotics · Preview</title>
<style>
*{box-sizing:border-box}
html,body{height:100%;margin:0}
body{display:grid;place-items:center;padding:24px;background:#000;color:#FFFEFA;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
main{width:100%;max-width:380px}
h1{margin:0 0 8px;font-size:28px;line-height:1.15;font-weight:500;letter-spacing:-.02em}
p{margin:0 0 28px;color:rgba(255,254,250,.7)}
label{display:block;margin:0 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,254,250,.7)}
input{display:block;width:100%;height:52px;padding:0 16px;background:transparent;color:inherit;font:inherit;border:1px solid rgba(255,254,250,.28);border-radius:4px;outline:0}
input:focus-visible{border-color:#FFFEFA}
.err{margin:8px 0 0;font-size:14px;color:#E0A06F}
button{display:block;width:100%;height:52px;margin:20px 0 0;background:#FFFEFA;color:#000;font:inherit;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;border:0;border-radius:4px;cursor:pointer}
button:focus-visible{outline:2px solid #E0A06F;outline-offset:3px}
</style>
</head>
<body>
<main>
<h1>AD Robotics preview</h1>
<p>This is a preview of the website. Enter the password you were given to see it.</p>
<form method="post" action="${ACCESS_PATH}">
<input type="hidden" name="next" value="${esc(next)}">
<label for="pw">Password</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required autofocus${wrong ? ' aria-invalid="true" aria-describedby="pwErr"' : ''}>
${wrong ? '<p class="err" id="pwErr">That password is not right. Please try again.</p>' : ''}
<button type="submit">View the site</button>
</form>
</main>
</body>
</html>`
}
