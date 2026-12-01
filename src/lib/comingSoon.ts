import { headers } from 'next/headers'
import { cache } from 'react'
import { previewUser } from './pages'

/**
 * Coming soon mode: visitors see the coming soon page instead of the site.
 *   COMING_SOON_HOSTS   comma-separated domains that show it (for example adrobotics.com,www.adrobotics.com).
 *                       Every other address of the same deployment keeps showing the site.
 *   COMING_SOON=1       shows it on every address.
 * Someone signed in to the admin still sees the real site. The admin, the API and /docs are not affected.
 * /coming-soon always shows the page, whatever the setting.
 */
const list = (value?: string): string[] =>
  (value || '').split(',').map((h) => h.trim().toLowerCase().replace(/:\d+$/, '')).filter(Boolean)

export const comingSoonOn = (host?: string | null): boolean => {
  if (['1', 'true'].includes((process.env.COMING_SOON || '').toLowerCase())) return true
  const name = (host || '').toLowerCase().replace(/:\d+$/, '')
  return Boolean(name) && list(process.env.COMING_SOON_HOSTS).includes(name)
}

export const showComingSoon = cache(async (): Promise<boolean> => {
  const h = await headers()
  return comingSoonOn(h.get('x-forwarded-host') || h.get('host')) && !(await previewUser())
})

/** The title and description of the holding page this one copies. */
export const comingSoonMeta = {
  title: 'AD Robotics | Coming Soon',
  description: 'AD Robotics: intelligent automation and robotics solutions. Coming soon.',
}
