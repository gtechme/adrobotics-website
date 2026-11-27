/**
 * Loads the content of the static demo (index.html / about.html, copy V1) into Payload.
 * Run once on an empty database:  pnpm seed
 * It stops if content is already there, so it never overwrites edits made in the admin.
 */
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'

const MEDIA = path.resolve(process.cwd(), 'public/assets/media')

type Shape = 'none' | 'u1' | 'u2' | 'u3' | 'e1' | 'e2'
type Colour = 'amber' | 'sky' | 'sage' | 'terracotta' | 'white'
type Mark = { shape: Shape; colour: Colour; width?: number; flatten?: number; x?: number; y?: number; bold?: number }
const hl = (before: string, highlight: string, mark: Mark, extra: Record<string, unknown> = {}) => ({
  before,
  highlight,
  mark,
  ...extra,
})
const amberLine: Mark = { shape: 'u1', colour: 'amber', width: 0.98, flatten: 0.3, x: 0.02, y: 0.98, bold: 1.1 }
const sageLine = (shape: Shape): Mark => ({ shape, colour: 'sage', width: 1.04, flatten: 0.32, y: 0.95, bold: 1.2 })

/* Lexical rich text, as stored by Payload's editor */
const text = (t: string) => ({ type: 'text', text: t, detail: 0, format: 0, mode: 'normal', style: '', version: 1 })
const link = (t: string, url: string) => ({
  type: 'link', version: 3, direction: 'ltr', format: '', indent: 0,
  fields: { linkType: 'custom', newTab: false, url },
  children: [text(t)],
})
const rich = (...children: unknown[]) => ({
  root: {
    type: 'root', version: 1, direction: 'ltr', format: '', indent: 0,
    children: [{ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, textStyle: '', children }],
  },
})

async function seed() {
  const payload = await getPayload({ config })

  const existing = await payload.count({ collection: 'solutions' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Content is already there; nothing was changed.')
    process.exit(0)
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
      headline: hl('Greater reach.', 'Live alerts', sageLine('u3'), { breakBeforeHighlight: true, stop: true }),
      description: 'The Robodog patrols large spaces, navigating obstacles, and alerting security teams when something needs attention. The team reviews the alert and decides what happens next.',
      still: ['image-06-f7ced9e14d.jpg', 'A humanoid robot on patrol in a busy city plaza'], film: 'sol-security.mp4',
    },
    {
      name: 'Facility Management', slug: 'facility-management',
      headline: hl('Spot issues early.', 'Act sooner', sageLine('u1'), { breakBeforeHighlight: true, stop: true }),
      description: 'Our robots take on the repetitive checks, inspecting plant rooms to spot leaks, obstructions, and equipment issues early. Facility teams get the information to act sooner, and more time for the work that needs a person.',
      still: ['image-08-28f4655df9.jpg', 'A humanoid robot riding a lift with office workers'], film: 'sol-facility.mp4',
    },
    {
      name: 'Critical Infrastructure', slug: 'critical-infrastructure',
      headline: hl('Hazardous inspections.', 'Taken on', sageLine('u2'), { breakBeforeHighlight: true, stop: true }),
      description: 'The Robodog inspects industrial sites and other hazardous places that are difficult or dangerous for people to enter. It shares what it finds with the teams overseeing operations, who decide what happens next.',
      still: ['image-10-e33b33c2fe.jpg', 'A robo-dog inspecting a desert site with two engineers'], film: 'sol-infrastructure.mp4',
    },
    {
      name: 'Logistics', slug: 'logistics',
      headline: hl('From the lobby\nto the', 'doorstep', sageLine('u3')),
      description: 'The Delivery Bot carries deliveries autonomously from a building’s lobby to the resident’s door, making the last stretch simpler for residents and smarter for property management companies. In warehouses and manufacturing, our robots add consistency to repetitive workflows.',
      still: ['image-12-6fe3addb5b.jpg', 'A Dbot delivery robot waiting in a building lobby'], film: 'sol-logistics.mp4',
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
  const robots = [
    ['Humanoid', 'The Humanoid is designed to work in spaces built for people, taking on repetitive and physically demanding tasks. It is currently in active development.', 'image-20-0c8dc0fa83.jpg', 'robot-humanoid.mp4', '50% 30%', '45% 50%'],
    ['Robodog', 'The Robodog patrols and inspects environments from warehouses and industrial sites, to places that are difficult or dangerous for people to enter. It shares what it finds with the teams overseeing operations.', 'image-21-d85fce56f0.jpg', 'robot-robodog.mp4', '50% 55%', '46% 70%'],
    ['Delivery Bot', 'The Delivery Bot is a wheeled robot that carries deliveries autonomously from a building’s lobby to the resident’s doorstep.', 'image-22-c2209a0992.jpg', 'robot-dbot.mp4', '50% 45%', '76% 50%'],
  ]
  const robotIds: number[] = []
  for (const [name, description, image, film, imagePosition, filmPosition] of robots) {
    const doc = await payload.create({
      collection: 'robots',
      data: { name, description, image: await media(image), film: await media(film), imagePosition, filmPosition },
    })
    robotIds.push(doc.id as number)
  }

  payload.logger.info('News…')
  const news = [
    ['Inside the lab: how One Brain learns to walk, patrol and deliver', 'inside-the-lab', 'Our engineers on how a single autonomy stack learns from every robot in the fleet, and gets better with each shift.', 'image-27-a0d33c6632.jpg', '50% 35%', true],
    ['AD Robotics launches as the UAE’s first full-stack physical AI company', 'ad-robotics-launches', 'One brain, many bodies: a fleet of humanoids, robo-dogs and delivery bots built to work alongside people.', 'image-25-7016c96274.jpg', '50% 30%', false],
    ['Memorandum of understanding signed to pilot autonomous patrol across Abu Dhabi sites', 'mou-autonomous-patrol', 'Robo-dogs and humanoids will patrol and inspect around the clock, reporting live to the security team.', 'image-26-739bb45db0.jpg', '50% 30%', false],
  ] as const
  let day = 0
  for (const [title, slug, summary, image, imagePosition, featured] of news) {
    await payload.create({
      collection: 'news',
      data: { title, slug, summary, image: await media(image), imagePosition, featured, publishedAt: new Date(Date.UTC(2026, 10, 26 - day++)).toISOString() },
    })
  }

  payload.logger.info('Social posts…')
  const posts = [
    ['linkedin', 'image-26-739bb45db0.jpg', '2 days ago', false, 'Our robo-dog completed its first extended autonomous patrol: every checkpoint logged, every anomaly reported live.'],
    ['instagram', 'image-21-d85fce56f0.jpg', '4 days ago', false, 'Golden hour at the Grand Mosque. Robo-dog on its evening inspection round.'],
    ['youtube', 'image-27-a0d33c6632.jpg', '1 week ago', true, 'Watch: the humanoid takes on the obstacle course: stairs, ramps and a loaded carry.'],
    ['x', 'image-25-7016c96274.jpg', '1 week ago', false, 'One brain, many bodies. Humanoid, robo-dog and Dbot now share a single autonomy stack.'],
    ['linkedin', 'team-3.webp', '2 weeks ago', false, 'Field test day in the hangar. Our engineers walk the robo-dog through a new inspection route before it goes live.'],
    ['instagram', 'image-22-c2209a0992.jpg', '3 weeks ago', false, 'Final-mile, sorted. Dbot rolls a lunch order from reception to the tenth floor.'],
    ['youtube', 'image-04-33ef6d6658.jpg', '3 weeks ago', true, 'A night on patrol: how robo-dog covers a residential perimeter from dusk to dawn.'],
    ['x', 'team-1.webp', '1 month ago', false, 'Balance before speed. Our locomotion team on teaching a humanoid to walk on real-world floors.'],
  ] as const
  const postIds: number[] = []
  for (const [network, image, dateLabel, isVideo, body] of posts) {
    const doc = await payload.create({
      collection: 'social-posts',
      data: { network, url: '#', image: await media(image), dateLabel, isVideo, text: body },
    })
    postIds.push(doc.id as number)
  }

  payload.logger.info('FAQs…')
  const faqs: [string, ReturnType<typeof rich>][] = [
    ['Who owns AD Robotics?', rich(text('AD Robotics is owned by its commercialization arm, VentureOne, and its lead investor BlueFive Capital.'))],
    ['Does AD Robotics manufacture its own hardware?', rich(text('AD Robotics designs its hardware in-house in Abu Dhabi. Production scaling is conducted in collaboration with specialized global hardware partners to maintain high quality while achieving cost efficiency.'))],
    ['How do clients purchase or hire these robots?', rich(text('AD Robotics operates on a Robots-as-a-Service (RaaS) / pay-as-you-consume model. '), link('Contact us', '/#contact'), text(' for more information.'))],
    ['Will robots replace human workers?', rich(text("No. AD Robotics' robots are designed to expand what people can do, not replace them, with people remaining in command. Our robots take on repetitive, hazardous or round-the-clock tasks, such as night patrols, continuous thermal inspection, or carrying heavy loads between floors, giving organizations reliable capability expansion, and giving their teams more time for enhancing productivity, safety and quality of life: the higher-value work only people can do, like customer service, supervision and decision-making."))],
    ['Where is AD Robotics based?', rich(text('AD Robotics is headquartered in Abu Dhabi.'))],
  ]
  const faqIds: number[] = []
  for (const [question, answer] of faqs) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const doc = await payload.create({ collection: 'faqs', data: { question, answer: answer as any } })
    faqIds.push(doc.id as number)
  }

  payload.logger.info('Team…')
  const team = [
    ['Locomotion Lead', 'team-1.webp', 'An engineer working face to face with a humanoid robot'],
    ['Perception Engineer', 'team-2.webp', 'An engineer smiling beside a humanoid robot in the lab'],
    ['Field Operations', 'team-3.webp', 'Two engineers watching a robo-dog in a hangar'],
    ['Systems Integration', 'team-4.webp', 'Two site engineers reviewing robot data on a tablet'],
  ]
  const memberIds: number[] = []
  for (const [role, photo, alt] of team) {
    const doc = await payload.create({ collection: 'team-members', data: { role, photo: await media(photo, alt) } })
    memberIds.push(doc.id as number)
  }

  payload.logger.info('Pages…')
  await payload.updateGlobal({
    slug: 'header',
    data: {
      links: [
        { label: 'Solutions', href: '/#solutions' },
        { label: 'Products', href: '/#products' },
        { label: 'News', href: '/#news' },
        { label: 'About Us', href: '/about' },
      ],
      cta: { label: 'Contact Us', href: '/#contact' },
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      headline: hl('Intelligence in', 'human hands', amberLine),
      columns: [
        { label: 'Solutions', links: [
          { label: 'Security', href: '/#security' },
          { label: 'Facility management', href: '/#facility-management' },
          { label: 'Critical infrastructure', href: '/#critical-infrastructure' },
          { label: 'Logistics', href: '/#logistics' },
        ] },
        { label: 'Products', links: [
          { label: 'Robots', href: '/#robots' },
          { label: 'Command and control', href: '/#command-control' },
          { label: 'Intelligence layer', href: '/#intelligence-layer' },
        ] },
        { label: 'Company', links: [
          { label: 'About Us', href: '/about' },
          { label: 'News', href: '/#news' },
          { label: 'Contact Us', href: '/#contact' },
        ] },
      ],
      followLabel: 'Follow',
      social: [
        { network: 'linkedin', href: '/#social' },
        { network: 'instagram', href: '/#social' },
        { network: 'x', href: '/#social' },
        { network: 'youtube', href: '/#social' },
      ],
      copyright: '© 2026. All rights reserved.',
      legal: [{ label: 'Terms', href: '#' }, { label: 'Privacy', href: '#' }],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      _status: 'published',
      title: 'Home',
      slug: 'home',
      meta: { title: 'AD Robotics · Intelligence in Human Hands' },
      layout: [
        {
          blockType: 'hero',
          headline: hl('Intelligence in', 'Human Hands', amberLine, { breakBeforeHighlight: true }),
          subheading: 'AD Robotics provides robotic services for work that asks too much of the people who do it.',
          primaryLabel: 'See our solutions',
          primaryHref: '/#solutions',
          videoLabel: 'Watch video',
          film: await media('video-02-9f9d156161.mp4'),
          filmPoster: await media('image-04-33ef6d6658.jpg'),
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
          intro: 'Each robot is suited to a different task. All of them run on the same intelligence layer.',
          robotCards: robotIds,
          robots: { title: 'Robots', description: 'The Humanoid, the Robodog, and the Delivery Bot are designed to work alongside teams. Each takes on a different task, from patrols and inspections to deliveries.' },
          commandControl: { title: 'Command and control', description: 'Teams monitor what the robots capture, receive live alerts, and choose how to respond.' },
          intelligenceLayer: { title: 'Intelligence layer', description: 'The intelligence layer is the shared AI technology behind our robotic services. It brings together what the robots capture, so teams have a clearer view of what is happening on site.' },
          ctaLabel: 'Contact Us',
        },
        {
          blockType: 'news',
          headline: { ...hl('News and', 'insights', { shape: 'e1', colour: 'sky' }), after: 'from AD Robotics' },
          intro: 'Stay up to date with announcements, updates, and stories from our team.',
          buttonLabel: 'All articles',
          buttonHref: '#',
        },
        {
          blockType: 'social',
          headline: hl('Follow', 'us', { shape: 'e1', colour: 'amber', width: 1.5 }),
          intro: 'See the robots at work and meet the engineers behind them.',
          posts: postIds,
        },
        {
          blockType: 'contact',
          headline: hl('Get in', 'touch', { shape: 'u3', colour: 'sky', width: 1.15, flatten: 0.32, y: 0.92, bold: 1.1 }),
          subheading: 'Let’s put robots to work for you',
          body: 'Tell us about your site and what you need. Our team will get back to you to discuss how we can help, or to arrange a demo.',
          officeLabel: 'Head office',
          office: 'Abu Dhabi',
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
        description: 'An Abu Dhabi robotics company. Some work asks too much of the people who do it. AD Robotics provides robotic services that take it on.',
      },
      layout: [
        {
          blockType: 'pageIntro',
          headline: hl('An Abu Dhabi', 'robotics company', amberLine, { breakBeforeHighlight: true }),
          lede: 'Some work asks too much of the people who do it. AD Robotics provides robotic services that take it on.',
        },
        {
          blockType: 'textWithCards',
          headline: hl('What we', 'do', { shape: 'u3', colour: 'sage', width: 1.5, flatten: 0.32, x: -0.08, y: 0.92, bold: 1.1 }),
          body: [
            'We design and engineer robots and the intelligence layer that powers them. Our three robots are the Humanoid, the Robodog, and the Delivery Bot, each designed for a different kind of work. They take on tasks that are hazardous, repetitive or physically demanding, and work alongside the teams who use them.',
            'The intelligence layer is shared across all three robots. It brings together what they capture, including observations, alerts and operational data, so teams have a clearer view of what is happening on site. People can monitor operations and make more informed decisions.',
          ].join('\n\n'),
          cards: [
            { label: 'Vision', text: 'A world where people spend more time on what makes them human, and robots take care of the rest.' },
            { label: 'Mission', text: 'To build the brain and the bodies of the autonomous workforce, engineered in the UAE and deployed worldwide.' },
          ],
        },
        {
          blockType: 'textWithPicture',
          headline: hl('Services, not', 'hardware', { shape: 'e1', colour: 'sky' }),
          body: 'Our clients access the robots and the services that support them, rather than buying the hardware. That means intelligent robots and everything needed to keep them working. We deploy and manage them across each client’s sites, keep the software and intelligence up to date, maintain and repair them, and support day-to-day operations. Each deployment is tailored to the client’s task.',
          image: await media('image-10-e33b33c2fe.jpg', 'Two site engineers standing with a Robodog at a desert site'),
          imagePosition: '62% 50%',
          flip: false,
        },
        {
          blockType: 'textWithPicture',
          headline: hl('From', 'Abu Dhabi', { shape: 'u1', colour: 'sage', width: 1.04, flatten: 0.32, y: 0.95 }),
          body: 'Founded in Abu Dhabi, we design robots for real-world tasks, the demanding, hazardous and repetitive kind. We are a robotics company from Abu Dhabi, serving the region and beyond, and we work with organisations where safety, uptime and operational reliability matter most. We design our robots and services around the people who work alongside them.',
          image: await media('image-21-d85fce56f0.jpg', 'A Robodog in front of the Sheikh Zayed Grand Mosque in Abu Dhabi'),
          imagePosition: '50% 50%',
          flip: true,
        },
        {
          blockType: 'team',
          hidden: true,
          headline: hl('The people behind the', 'robots', { shape: 'u3', colour: 'sky', width: 1.08, flatten: 0.32, y: 0.92, bold: 1.1 }),
          body: 'Meet the engineers behind the Humanoid, the Robodog and the Delivery Bot. In short videos, they explain in their own words what they are building and why, and what they are still learning.',
          members: memberIds,
        },
        {
          blockType: 'careers',
          headline: hl('Build robots with', 'us', { shape: 'u3', colour: 'amber', width: 1.04, flatten: 0.32, y: 0.92, bold: 1.1 }),
          image: await media('image-08-28f4655df9.jpg', 'A Humanoid robot standing in a lift among a group of smiling colleagues'),
          imagePosition: '50% 50%',
          jobBoardUrl: 'https://job-boards.eu.greenhouse.io/adrobotics',
          jobBoardLabel: 'See our open roles on our job board',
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
