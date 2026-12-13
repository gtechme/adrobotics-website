/** Personal and free mail providers refused by the contact form. Mirrors the list in public/assets/js/site.js. */
const FREE = ['gmail.com','googlemail.com','yahoo.com','yahoo.co.uk','ymail.com','hotmail.com','hotmail.co.uk','outlook.com','live.com','msn.com','icloud.com','me.com','mac.com','aol.com','proton.me','protonmail.com','gmx.com','gmx.net','mail.com','zoho.com','yandex.com','yandex.ru','qq.com','163.com','126.com','rediffmail.com','tutanota.com','fastmail.com','hey.com']

/**
 * CONTACT_ALLOW_PERSONAL_EMAIL=1 switches the company-email rule off: the form then takes any valid address.
 * Unset (the default), personal providers are refused.
 */
export const personalEmailAllowed = (env: NodeJS.ProcessEnv = process.env): boolean =>
  ['1', 'true'].includes((env.CONTACT_ALLOW_PERSONAL_EMAIL || '').toLowerCase())

export function isFreeMail(value: string): boolean {
  const domain = (String(value).split('@')[1] || '').trim().toLowerCase()
  return FREE.includes(domain) || /^(yahoo|hotmail|outlook|live)\./.test(domain)
}

/**
 * A complete address: something@domain.tld. Stricter than the browser's own check, which accepts "name@company" with no
 * ending. The same pattern is in public/assets/js/site.js (isEmail); keep the two in step.
 */
export function isEmail(value: string): boolean {
  return /^[^\s@]+@([a-z0-9-]+\.)+[a-z0-9-]{2,}$/i.test(String(value).trim())
}
