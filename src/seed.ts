/**
 * Loads the site's content (the approved design build "demo-dark-v9.1" and the client's copy of 10/12/2026) into Payload.
 *
 *   pnpm seed             on an empty database. It stops if content is already there, so it never overwrites
 *                         edits made in the admin.
 *   pnpm seed:replace     replaces the site's content with this file's: it deletes every page, solution, robot,
 *                         news article, social post, question, People photo and media file, then loads them again,
 *                         and overwrites the Menu and Footer. Users, enquiries and the enquiry email settings are
 *                         left alone. Anything edited in the admin since the last seed is lost.
 */
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'

const MEDIA = path.resolve(process.cwd(), 'public/assets/media')
const REPLACE = process.env.SEED_REPLACE === '1'
const JOBS = 'https://job-boards.eu.greenhouse.io/adrobotics'

type Shape = 'none' | 'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6' | 'e1' | 'e2' | 'e3' | 's1'
type Colour = 'amber' | 'sky' | 'sage' | 'terracotta' | 'white'
type Mark = { shape: Shape; colour: Colour; width?: number; flatten?: number; x?: number; y?: number; bold?: number }
const hl = (before: string, highlight: string, mark: Mark, extra: Record<string, unknown> = {}) => ({
  before,
  highlight,
  mark,
  ...extra,
})
const amberLine: Mark = { shape: 'u1', colour: 'amber', width: 0.98, flatten: 0.3, x: 0.02, y: 0.98, bold: 1.1 }

/* Lexical rich text, as stored by Payload's editor */
const node = { version: 1, direction: 'ltr', format: '', indent: 0 }
const text = (t: string, bold = false) => ({ type: 'text', text: t, detail: 0, format: bold ? 1 : 0, mode: 'normal', style: '', version: 1 })
const link = (t: string, url: string) => ({
  type: 'link', version: 3, direction: 'ltr', format: '', indent: 0,
  fields: { linkType: 'custom', newTab: false, url },
  children: [text(t)],
})
const para = (...children: unknown[]) => ({ ...node, type: 'paragraph', textFormat: 0, textStyle: '', children })
/** A bulleted list. Each item is a bold label followed by its text. */
const bullets = (items: [string, string][]) => ({
  ...node, type: 'list', listType: 'bullet', tag: 'ul', start: 1,
  children: items.map(([label, rest], i) => ({ ...node, type: 'listitem', value: i + 1, children: [text(label, true), text(rest)] })),
})
const rich = (...blocks: unknown[]) => ({ root: { ...node, type: 'root', children: blocks } })

async function seed() {
  const payload = await getPayload({ config })

  const existing = await payload.count({ collection: 'solutions' })
  if (existing.totalDocs > 0 && !REPLACE) {
    payload.logger.info('Content is already there; nothing was changed. To replace it with the seed, run: pnpm seed:replace')
    process.exit(0)
  }
  if (REPLACE) {
    payload.logger.info('Replacing the content: removing what is there…')
    // pages first (they point at everything else), media last (everything points at it)
    for (const collection of ['pages', 'solutions', 'robots', 'news', 'social-posts', 'faqs', 'team-members', 'media'] as const) {
      await payload.delete({ collection, where: { id: { exists: true } } })
    }
  }

  const uploaded = new Map<string, number>()
  const media = async (file: string, alt = ''): Promise<number> => {
    const key = `${file}|${alt}`
    if (!uploaded.has(key)) {
      const doc = await payload.create({ collection: 'media', data: { alt }, filePath: path.join(MEDIA, file) })
      uploaded.set(key, doc.id as number)
    }
    return uploaded.get(key) as number
  }

  payload.logger.info('Solutions…')
  const solutions = [
    {
      name: 'Security', slug: 'security',
      tagline: 'Patrols taken on, your teams in command',
      description: 'Our robots patrol large spaces, navigating obstacles, and alerting security teams when something needs attention. The team reviews the alert and decides what happens next.',
      still: ['sol-security-banner.jpg', 'The control room screen confirming an authorised vehicle spotted by the Robodog'], stillPosition: '45% 50%', film: 'sol-security.mp4',
    },
    {
      name: 'Facility Management', slug: 'facility-management',
      tagline: 'Issues spotted early, your teams ready to act',
      description: 'Our robots take on the repetitive checks, inspecting plant rooms to spot leaks, obstructions, and equipment issues early. Facility teams get the information to act sooner, and more time for the work that needs a person.',
      still: ['sol-facility-banner.jpg', 'The Robodog inspecting rooftop ducts and pipework'], stillPosition: '44% 60%', film: 'sol-facility.mp4',
    },
    {
      name: 'Critical Infrastructure', slug: 'critical-infrastructure',
      tagline: 'Hazardous sites in view, your people out of harm’s way',
      description: 'Our robots inspect industrial sites and other hazardous places that are difficult or dangerous for people to enter. They share what they find with the teams overseeing operations, who decide what happens next.',
      still: ['sol-infrastructure-banner.jpg', 'A site officer following the Robodog’s live feed on a tablet'], stillPosition: '50% 50%', film: 'sol-infrastructure.mp4',
    },
    {
      name: 'Logistics', slug: 'logistics',
      tagline: 'From the lobby to the doorstep',
      description: 'The Delivery Bot carries deliveries autonomously from a building’s lobby to the resident’s door, making the last stretch simpler for residents and smarter for property management companies. In warehouses and manufacturing, our robots add consistency to repetitive workflows.',
      still: ['sol-logistics-banner.jpg', 'A resident collecting an order the Delivery Bot brought to the door'], stillPosition: '46% 50%', film: 'sol-logistics.mp4',
    },
  ]
  const solutionIds: number[] = []
  for (const s of solutions) {
    const doc = await payload.create({
      collection: 'solutions',
      data: { ...s, still: await media(s.still[0], s.still[1]), film: await media(s.film) },
    })
    solutionIds.push(doc.id as number)
  }

  payload.logger.info('Robots…')
  const robots: { name: string; tag?: string; description: string; image: string; imagePosition: string; film?: string }[] = [
    { name: 'Humanoid', tag: 'coming soon', description: 'The Humanoid is designed to work in spaces built for people, taking on repetitive and physically demanding tasks. Coming soon.', image: 'hero-humanoid.jpg', imagePosition: '46% 40%' },
    { name: 'Robodog', description: 'The Robodog patrols and inspects environments from warehouses and industrial sites, to places that are difficult or dangerous for people to enter. It shares what it finds with the teams overseeing operations.', image: 'robodog-nomad.jpg', imagePosition: '50% 50%', film: 'robot-robodog.mp4' },
    { name: 'Delivery Bot', description: 'The Delivery Bot is a wheeled robot that carries deliveries autonomously from a building’s lobby to the resident’s doorstep.', image: 'nm-8378.jpg', imagePosition: '55% 55%', film: 'robot-dbot.mp4' },
  ]
  const robotIds: number[] = []
  for (const r of robots) {
    const doc = await payload.create({
      collection: 'robots',
      data: { ...r, image: await media(r.image), film: r.film ? await media(r.film) : undefined },
    })
    robotIds.push(doc.id as number)
  }

  payload.logger.info('News…')
  await payload.create({
    collection: 'news',
    data: {
      title: 'AD Robotics launches at a $1 billion valuation',
      slug: 'ad-robotics-launches',
      summary: 'The launch comes at a time of accelerating global investment and innovation in humanoid robotics...',
      image: await media('hero-humanoid.jpg'),
      imagePosition: '50% 35%',
      featured: true,
      publishedAt: new Date(Date.UTC(2026, 11, 10)).toISOString(),
    },
  })

  payload.logger.info('Social posts…')
  const LINKEDIN = ['linkedin', 'https://www.linkedin.com/company/adrobotics/', 'AD Robotics'] as const
  const INSTAGRAM = ['instagram', 'https://www.instagram.com/adrobotics_/', '@adrobotics_'] as const
  const YOUTUBE = ['youtube', 'https://www.youtube.com/@ad_robotics', '@ad_robotics'] as const
  const X = ['x', 'https://x.com/_adrobotics', '@_adrobotics'] as const
  const posts = [
    [LINKEDIN, 'nm-8359.jpg', '2 days ago', false, 'Our Robodog completed its first extended autonomous patrol: every checkpoint logged, every anomaly reported live.'],
    [INSTAGRAM, 'nm-8357.jpg', '4 days ago', false, 'Golden hour at the Grand Mosque. Robodog on its evening inspection round.'],
    [YOUTUBE, 'hero-humanoid.jpg', '1 week ago', true, 'Watch: the humanoid takes on the obstacle course: stairs, ramps and a loaded carry.'],
    [X, 'nm-8385.jpg', '1 week ago', false, 'Three robots, one intelligence layer. The Humanoid, the Robodog and the Delivery Bot share what they capture.'],
    [LINKEDIN, 'nm-8362.jpg', '2 weeks ago', false, 'Field test day in the hangar. Our engineers walk the Robodog through a new inspection route before it goes live.'],
    [INSTAGRAM, 'nm-8391.jpg', '3 weeks ago', false, 'Final-mile, sorted. the Delivery Bot rolls a lunch order from reception to the tenth floor.'],
    [YOUTUBE, 'nm-8354.jpg', '3 weeks ago', true, 'A night on patrol: how Robodog covers a residential perimeter from dusk to dawn.'],
    [X, 'nm-8365.jpg', '1 month ago', false, 'Balance before speed. Our locomotion team on teaching a humanoid to walk on real-world floors.'],
  ] as const
  const postIds: number[] = []
  for (const [[network, url, handle], image, dateLabel, isVideo, body] of posts) {
    const doc = await payload.create({
      collection: 'social-posts',
      data: { network, url, handle, image: await media(image), dateLabel, isVideo, text: body },
    })
    postIds.push(doc.id as number)
  }

  payload.logger.info('FAQs…')
  const faqs: [string, ReturnType<typeof rich>][] = [
    ['What robots does AD Robotics offer?', rich(para(text('We provide robotic services that bring together the robots, the software that runs them and the support that keeps them working. Our intelligent service robots are designed to operate safely and efficiently in human environments. Our product lines include humanoid robots, robodogs, and delivery robots.')))],
    ['What types of things can these robots do?', rich(
      para(text('Our robots take on work that asks too much of the people who do it, while the teams overseeing operations decide what happens next.')),
      bullets([
        ['Security:', ' Our Robodog patrols large spaces and alerts security teams when something needs attention.'],
        ['Facility management:', ' Our robots inspect plant rooms to spot leaks, obstructions, and equipment issues early.'],
        ['Critical infrastructure:', ' Our Robodog inspects industrial sites and other hazardous places that are difficult or dangerous for people to enter.'],
        ['Logistics:', ' Our Delivery Bot carries deliveries autonomously from a building’s lobby to the resident’s door, and our robots add consistency to repetitive workflows.'],
      ]),
    )],
    ['How do clients purchase or hire these robots?', rich(para(text('AD Robotics operates a Robots-as-a-Service (RaaS) model. '), link('Contact us', '/#contact'), text(' for more information.')))],
    ['Will robots replace human workers?', rich(para(text('Our robots are designed to expand what people can do, with people remaining in charge. Our robots take on repetitive, hazardous, or tedious round-the-clock tasks without getting tired. Examples include night patrols and continuous thermal inspection. This gives organisations dependable extra capacity and frees their teams to focus on the higher-value work that only people can do, such as customer service, supervision, and decision-making. The result is greater productivity, safety, and quality of life.')))],
    ['Where is AD Robotics based?', rich(para(text('We’re headquartered in Abu Dhabi.')))],
  ]
  const faqIds: number[] = []
  for (const [question, answer] of faqs) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const doc = await payload.create({ collection: 'faqs', data: { question, answer: answer as any } })
    faqIds.push(doc.id as number)
  }

  payload.logger.info('People…')
  const team = [
    ['In the lab', 'ban-team-lab.jpg', 'Engineers testing the Robodog at a workbench in the lab'],
    ['At the bench', 'hero-banner.jpg', 'AD Robotics engineers working on Robodogs at the bench'],
    ['Delivery Bot workshop', 'ban-dbot-team.jpg', 'Engineers reviewing the Delivery Bot in the workshop'],
  ]
  const memberIds: number[] = []
  for (const [label, photo, alt] of team) {
    const doc = await payload.create({ collection: 'team-members', data: { label, photo: await media(photo, alt) } })
    memberIds.push(doc.id as number)
  }

  payload.logger.info('Menu, footer and pages…')
  await payload.updateGlobal({
    slug: 'header',
    data: {
      links: [
        { label: 'Solutions', href: '/#solutions' },
        { label: 'Products', href: '/#products' },
        { label: 'News', href: '/#news' },
        { label: 'About Us', href: '/about', dropdown: [{ label: 'Join us', href: JOBS }] },
      ],
      cta: { label: 'Contact Us', href: '/#contact' },
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      // "Abu Dhabi" is joined with a no-break space, so the first line never splits on a phone
      headline: hl('Designed in Abu\u00a0Dhabi\nfor', 'real-world work', amberLine),
      columns: [
        { label: 'Solutions', links: [
          { label: 'Security', href: '/#security' },
          { label: 'Facility management', href: '/#facility-management' },
          { label: 'Critical infrastructure', href: '/#critical-infrastructure' },
          { label: 'Logistics', href: '/#logistics' },
        ] },
        { label: 'Products', links: [
          { label: 'Robots', href: '/#robots' },
          { label: 'Intelligence layer', href: '/#intelligence-layer' },
          { label: 'Command and control', href: '/#command-control' },
        ] },
        { label: 'Company', links: [
          { label: 'About us', href: '/about' },
          { label: 'News', href: '/#news' },
          { label: 'Contact us', href: '/#contact' },
        ] },
        { label: 'Legal', links: [
          { label: 'Terms and conditions', href: '#' },
          { label: 'Privacy policy', href: '#' },
        ] },
      ],
      office: 'Head office · Abu Dhabi, UAE',
      social: [
        { network: 'linkedin', href: 'https://www.linkedin.com/company/adrobotics/' },
        { network: 'instagram', href: 'https://www.instagram.com/adrobotics_/' },
        { network: 'youtube', href: 'https://www.youtube.com/@ad_robotics' },
        { network: 'tiktok', href: 'https://www.tiktok.com/@adrobotics' },
        { network: 'x', href: 'https://x.com/_adrobotics' },
      ],
      copyright: '© 2026 AD Robotics. All rights reserved.',
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      _status: 'published',
      title: 'Home',
      slug: 'home',
      meta: { title: 'AD Robotics · Robotic services for real-world work' },
      layout: [
        {
          blockType: 'hero',
          headline: hl('Robotic services for', 'real-world work', amberLine, { breakBeforeHighlight: true }),
          subheading: 'AD Robotics designs, deploys, and manages robots that take on hazardous and repetitive work.',
          primaryLabel: 'See our solutions',
          primaryHref: '/#solutions',
        },
        {
          blockType: 'solutions',
          headline: hl('Autonomy', 'at work', { shape: 'e1', colour: 'sky' }),
          intro: 'Four industries, one platform.\nHere is what our robots do in each.',
          banners: solutionIds,
          ctaLabel: 'Contact Us',
        },
        {
          blockType: 'products',
          headline: hl('Three robots. One', 'intelligence layer', { shape: 'u3', colour: 'amber', width: 1.04, flatten: 0.3, y: 0.94, bold: 1.1 }, { stop: true }),
          robotCards: robotIds,
          robots: { title: 'Robots', description: 'The Humanoid, the Robodog, and the Delivery Bot are designed to do real work. Each takes on a different task, from patrols and inspections to deliveries.' },
          intelligenceLayer: { title: 'Intelligence layer', description: 'The intelligence layer is the shared AI technology behind our robotic services. It brings together what the robots capture, so your teams have a clearer view of what is happening on site.' },
          commandControl: { title: 'Command and control', description: 'Robots operate on the ground and send live alerts to the team. Teams monitor what the robots capture, choose how to respond, and can run a mission remotely.' },
          ctaLabel: 'Tell us about your challenge',
        },
        {
          blockType: 'news',
          headline: { ...hl('News and', 'insights', { shape: 'e1', colour: 'sky' }), after: 'from AD Robotics' },
        },
        {
          // "Follow us" is switched off for now (client request, 10 Dec); untick "Hide this section" to bring it back
          blockType: 'social',
          hidden: true,
          headline: hl('Follow', 'us', { shape: 'e1', colour: 'amber', width: 1.5 }),
          intro: 'See the robots at work and meet the engineers behind them.',
          posts: postIds,
        },
        {
          blockType: 'contact',
          headline: hl('Get in', 'touch', { shape: 'u3', colour: 'sky', width: 1.15, flatten: 0.32, y: 0.92, bold: 1.1 }),
          subheading: 'Let’s put robots to work for you',
          body: 'Tell us about your site and what you need. Our team will get back to you to discuss how we can help, or to arrange a demo.',
          submitLabel: 'Send enquiry',
        },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      _status: 'published',
      title: 'About Us',
      slug: 'about',
      meta: {
        title: 'About AD Robotics',
        description: 'The UAE’s autonomous robotics company.',
      },
      layout: [
        {
          blockType: 'pageIntro',
          headline: hl('The UAE’s autonomous', 'robotics company', { shape: 'u3', colour: 'sage', width: 1.02, flatten: 0.3 }),
          buttons: [
            { label: 'Talk to our team', href: '/#contact' },
            { label: 'Join us', href: JOBS },
          ],
          video: await media('about-film.mp4'),
          videoPoster: await media('about-film-poster.jpg'),
        },
        {
          blockType: 'textWithVideo',
          headline: hl('What we', 'do', { shape: 'u3', colour: 'sage', width: 1.5, flatten: 0.32, x: -0.08, y: 0.92, bold: 1.1 }),
          body: [
            'We design and engineer robots and the intelligence layers that power them. Our three robots are the Humanoid, the Robodog, and the Delivery Bot, each designed for a different kind of work. They take on tasks that are hazardous, repetitive, or physically demanding, and work alongside the teams who use them.',
            'The intelligence layers are shared across all three robots. They bring together what the robots capture, including observations, alerts, and operational data, so teams have a clearer view of what is happening on site. People can monitor operations and make more informed decisions.',
            "We want to help put the UAE at the forefront of robotics. By building homegrown capability in Abu Dhabi, we aim to serve markets well beyond the region. We were incubated by VentureOne, the venture-building arm of Abu Dhabi's Advanced Technology Research Council (ATRC). VentureOne turns research from the Technology Innovation Institute (TII) into commercial companies and products.",
            'AD Robotics is backed by General Catalyst, Human Capital, and BlueFive Capital.',
          ].join('\n\n'),
          videos: [await media('robot-robodog.mp4'), await media('robot-dbot.mp4')],
          videoPoster: await media('robot-films-poster.jpg'),
          flip: false,
        },
        {
          blockType: 'team',
          hidden: false,
          headline: hl('The people behind the', 'robots', { shape: 'u3', colour: 'sky', width: 1.08, flatten: 0.32, y: 0.92, bold: 1.1 }),
          body: 'Meet the engineers behind AD Robotics.',
          buttons: [
            { label: 'See our solutions', href: '/#solutions' },
            { label: 'Talk to our team', href: '/#contact' },
          ],
          members: memberIds,
        },
        { blockType: 'faq', headline: hl('Questions,', 'answered', { shape: 'e2', colour: 'sky' }), items: faqIds },
      ],
    },
  })

  payload.logger.info(`Done. ${uploaded.size} media files uploaded.`)
  process.exit(0)
}

// "payload run" exits as soon as the file has been imported, so the work has to be awaited at the top level
try {
  await seed()
} catch (err) {
  console.error(err)
  process.exit(1)
}
