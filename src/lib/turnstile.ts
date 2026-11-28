/**
 * Cloudflare Turnstile, the CAPTCHA on the contact form. It is on when both keys are set:
 *   TURNSTILE_SITE_KEY     public, placed in the page
 *   TURNSTILE_SECRET_KEY   private, used here to check a visitor's token with Cloudflare
 * With either missing, the form works without it (local development).
 */

export const turnstileSiteKey = (): string => process.env.TURNSTILE_SITE_KEY || ''

export const turnstileEnabled = (): boolean => Boolean(process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY)

/** True when Cloudflare confirms the token. Any failure, including Cloudflare being unreachable, counts as "not confirmed". */
export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  if (!token) return false
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY || '', response: token })
    if (ip && ip !== 'unknown') body.set('remoteip', ip)
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8000) })
    if (!res.ok) return false
    return ((await res.json()) as { success?: boolean }).success === true
  } catch {
    return false
  }
}
