import React from 'react'
import type { Payload, TypedUser } from 'payload'
import { Gutter, SetStepNav } from '@payloadcms/ui'
import { isMailConfigured } from '@/email/graph'

/**
 * The admin's home screen, in place of Payload's default grid. Kept plain: a title, two shortcuts, and three short
 * groups of link boxes (the website, its content, the settings), each with a few words saying what it is. No lists
 * of records here; the only live figure is how many enquiries are new. Several other layouts were tried and turned
 * down (lists of pages and enquiries, a text-only index, three large panels, groups named as in the side menu), so
 * keep this shape. Styles are in src/app/(payload)/custom.scss, under "home screen".
 */

type Link = { href: string; label: string; note?: string; alert?: boolean }

const CONTENT: Link[] = [
  { href: '/admin/collections/solutions', label: 'Solutions', note: 'What the company offers' },
  { href: '/admin/collections/robots', label: 'Robots', note: 'The products' },
  { href: '/admin/collections/team-members', label: 'People', note: 'The photo reel on About Us' },
  { href: '/admin/collections/faqs', label: 'Questions and answers', note: 'The FAQ list' },
  { href: '/admin/collections/news', label: 'News', note: 'Articles' },
  { href: '/admin/collections/social-posts', label: 'Social posts', note: 'The Follow Us feed' },
  { href: '/admin/collections/media', label: 'Photos and videos', note: 'Everything uploaded' },
]

function Links({ id, title, items }: { id: string; title: string; items: Link[] }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="adr-home__label">{title}</h2>
      <ul className="adr-home__links">
        {items.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <span>{l.label}</span>
              {l.note && <small className={l.alert ? 'adr-home__alert' : undefined}>{l.note}</small>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export async function Dashboard({ payload, user }: { payload: Payload; user?: TypedUser | null }) {
  // read as the signed-in person, so this screen never shows what they could not open themselves
  const as = { overrideAccess: false, user: user || undefined } as const
  const [fresh, settings] = await Promise.all([
    payload.count({ collection: 'contact-submissions', where: { status: { equals: 'new' } }, ...as }),
    payload.findGlobal({ slug: 'enquiry-settings', depth: 0, ...as }),
  ])
  const recipients = (settings.recipients || []).filter((r) => r.email).length
  // the one warning on this screen, on the box where it is fixed: enquiries would arrive without anybody being told
  const problem = !isMailConfigured() ? 'Email is not set up on the server yet' : recipients === 0 ? 'No address added yet' : ''

  const website: Link[] = [
    { href: '/admin/collections/pages', label: 'Pages', note: 'Home, About Us and the rest' },
    { href: '/admin/collections/contact-submissions', label: 'Enquiries', note: fresh.totalDocs > 0 ? `${fresh.totalDocs} new` : 'No new enquiries' },
  ]
  const settingsLinks: Link[] = [
    { href: '/admin/globals/header', label: 'Menu', note: 'Top of every page' },
    { href: '/admin/globals/footer', label: 'Footer', note: 'Bottom of every page' },
    { href: '/admin/globals/enquiry-settings', label: 'Enquiry emails', note: problem || 'Who receives enquiries', alert: Boolean(problem) },
    { href: '/admin/collections/users', label: 'Admin users', note: 'Who can sign in here' },
  ]

  return (
    <Gutter className="dashboard adr-home">
      {/* "/ Dashboard" beside the logo, as other screens show "/ Pages"; Payload leaves it empty on this screen */}
      <SetStepNav nav={[{ label: 'Dashboard' }]} />
      <header className="adr-home__top">
        <div>
          <h1>AD Robotics website</h1>
          <p>Edit the pages, keep the content up to date and answer enquiries.</p>
        </div>
        <nav aria-label="Shortcuts">
          <a className="adr-home__btn" href="/" target="_blank" rel="noopener">View the website</a>
          <a className="adr-home__btn adr-home__btn--quiet" href="/docs/user-guide/getting-started" target="_blank" rel="noopener">Help</a>
        </nav>
      </header>
      <Links id="adr-home-site" title="The website" items={website} />
      <Links id="adr-home-content" title="Content the pages use" items={CONTENT} />
      <Links id="adr-home-settings" title="Site-wide and settings" items={settingsLinks} />
    </Gutter>
  )
}
