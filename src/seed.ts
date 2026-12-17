/**
 * Loads the site's content (the approved design build "demo-dark-v9.2" and the client's copy of 11/12/2026) into Payload.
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
const link = (t: string, url: string, newTab = false) => ({
  type: 'link', version: 3, direction: 'ltr', format: '', indent: 0,
  fields: { linkType: 'custom', newTab, url },
  children: [text(t)],
})
const h2 = (t: string) => ({ ...node, type: 'heading', tag: 'h2', children: [text(t)] })
/** A plain bulleted list. */
const list = (items: string[]) => ({
  ...node, type: 'list', listType: 'bullet', tag: 'ul', start: 1,
  children: items.map((t, i) => ({ ...node, type: 'listitem', value: i + 1, children: [text(t)] })),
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
      still: ['sol-security-banner.jpg', 'The control room screen confirming an authorised vehicle spotted by our robodog'], stillPosition: '45% 50%', film: 'sol-security.mp4', filmStart: 13.36,
    },
    {
      name: 'Facility management', slug: 'facility-management',
      tagline: 'Issues spotted early, your teams ready to act',
      description: 'Our robots take on the repetitive checks, inspecting plant rooms to spot leaks, obstructions, and equipment issues early. Facility teams get the information to act sooner, and more time for the work that needs a person.',
      still: ['sol-facility-frame.jpg', 'Our robodog inspecting rooftop ducts and pipework'], stillPosition: '44% 60%', film: 'sol-facility.mp4', filmStart: 1.36,
    },
    {
      name: 'Critical infrastructure', slug: 'critical-infrastructure',
      tagline: 'Hazardous sites in view, your people out of harm’s way',
      description: 'Our robots inspect industrial sites and other hazardous places that are difficult or dangerous for people to enter. They share what they find with the teams overseeing operations, who decide what happens next.',
      still: ['sol-infrastructure-banner.jpg', 'A site officer following our robodog’s live feed on a tablet'], stillPosition: '50% 50%', film: 'sol-infrastructure.mp4', filmStart: 8.56,
    },
    {
      name: 'Logistics', slug: 'logistics',
      tagline: 'From the lobby to the doorstep',
      description: 'Our delivery bot carries deliveries autonomously from a building’s lobby to the resident’s door, making the last stretch simpler for residents and smarter for property management companies. In warehouses and manufacturing, our robots add consistency to repetitive workflows.',
      still: ['sol-logistics-frame.jpg', 'A resident collecting an order our delivery bot brought to the door'], stillPosition: '46% 50%', film: 'sol-logistics.mp4', filmStart: 10,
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
  // the card titles keep a capital; everywhere else the robots' names are lower case (client decision, design v9.2)
  const robots: { name: string; tag?: string; description: string; image: string; alt: string; imagePosition: string; film?: string }[] = [
    { name: 'Humanoid', tag: 'coming soon', description: 'Our humanoid is designed to work in spaces built for people, taking on repetitive and physically demanding tasks. Coming soon.', image: 'humanoid-face.jpg', alt: 'Our humanoid', imagePosition: '67% 50%' },
    { name: 'Robodog', description: 'Our robodog patrols and inspects environments from warehouses and industrial sites, to places that are difficult or dangerous for people to enter. It shares what it finds with the teams overseeing operations.', image: 'robodog-nomad.jpg', alt: 'Our robodog', imagePosition: '50% 50%', film: 'robot-robodog.mp4' },
    { name: 'Delivery bot', description: 'Our delivery bot is a wheeled robot that carries deliveries autonomously from a building’s lobby to the resident’s doorstep.', image: 'nm-8378.jpg', alt: 'Our delivery bot', imagePosition: '55% 55%', film: 'robot-dbot.mp4' },
  ]
  const robotIds: number[] = []
  for (const { alt, ...r } of robots) {
    const doc = await payload.create({
      collection: 'robots',
      data: { ...r, image: await media(r.image, alt), film: r.film ? await media(r.film) : undefined },
    })
    robotIds.push(doc.id as number)
  }

  payload.logger.info('News…')
  await payload.create({
    collection: 'news',
    data: {
      title: 'AD Robotics launches at a $1 billion valuation',
      slug: 'ad-robotics-launches',
      summary: 'The launch comes at a time of accelerating global investment and innovation in robotics...',
      image: await media('hero-humanoid.jpg', 'Silhouette of our humanoid against a blue light'),
      imagePosition: '50% 35%',
      featured: true,
      publishedAt: new Date(Date.UTC(2026, 11, 10)).toISOString(),
      // The article page (/news/ad-robotics-launches), from the client's press release. Left out until confirmed, as in the
      // design build: the exact day, the General Catalyst quote, About General Catalyst / Human Capital, the media contact.
      headline: hl('AD Robotics launches at a', '$1 billion valuation', { shape: 'u3', colour: 'amber', width: 1.04, flatten: 0.3, y: 0.94, bold: 1.1 }),
      lede: 'Raised from General Catalyst, Human Capital and BlueFive Capital.',
      dateline: 'Press release · Abu Dhabi · December 2026',
      sections: [
        {
          blockType: 'articleText',
          headline: hl('The', 'announcement', { shape: 'u3', colour: 'sky', width: 1.06, flatten: 0.32, y: 0.92, bold: 1.1 }),
          content: rich(
            para(text('AD Robotics, a UAE-based start-up dedicated to the development and commercialisation of intelligent robots, has emerged from stealth mode and raised $120 million in a new funding round at a valuation of $1 billion. The round brings in international venture capital firms General Catalyst and Human Capital, alongside BlueFive Capital, which bootstrapped and seed-funded the company.')),
            para(text('AD Robotics was incubated by VentureOne, the venture-building arm of Abu Dhabi’s Advanced Technology Research Council (ATRC), with its technical team hosted within the Technology Innovation Institute (TII).')),
            para(text('While in stealth, the company has attracted more than 100 team members bringing robotics and physical AI expertise into Abu Dhabi. AD Robotics started pilots in the UAE with select clients including Transguard Group, Aldar, Abu Dhabi Department of Municipalities and Transport (DMT), EDGE Group, Noon and TAQA, with further deployments being prepared with other partners.')),
            para(text('AD Robotics focuses on deploying its proprietary robots and AI models to perform specific jobs, starting with security, inspection and logistics. Its ambition is to build practical robotic solutions that work alongside people, improve productivity and address real-world challenges across industries.')),
            para(text('The launch comes at a time of accelerating global investment and innovation in robotics as advances in AI enable machines to move beyond computers and screens and interact with the physical world. AD Robotics aims to position the UAE at the forefront of this emerging industry, developing homegrown capabilities with the potential to serve markets well beyond the region.')),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ) as any,
          quote: 'Our ambition is to build robots that work safely alongside people and fit naturally into everyday life. We deploy robots that do real jobs, starting in security, inspection and logistics. The UAE has committed to leading in advanced technology and artificial intelligence, and we intend to play a meaningful part by building home-grown robotics capabilities. The backing of General Catalyst, Human Capital and BlueFive Capital is a strong vote of confidence in our ambition, and gives us the foundation to invest in our technology and our team as we grow.',
          quoteBy: 'Reda Nidhakou, Co-founder and Interim CEO, AD Robotics',
        },
        {
          blockType: 'articleList',
          headline: hl('About the', 'companies', { shape: 'e2', colour: 'sky' }),
          items: [
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { title: 'AD Robotics', text: rich(para(text('AD Robotics is a UAE-based robotics start-up focused on developing and commercialising next-generation robotic systems. Emerging from an incubation programme led by VentureOne, the company aims to advance the application of robotics across industries, developing solutions designed to operate alongside people and address real-world operational challenges.'))) as any },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { title: 'VentureOne', text: rich(para(text('VentureOne, the Advanced Technology Research Council (ATRC)’s venture builder and commercialization arm, bridges the gap between pioneering research and market-ready practical applications by delivering transformative solutions in AI, autonomy, cybersecurity, and climate tech to partners and clients across the public and private sectors. It merges cutting-edge research with deep technical expertise, fostering innovation that enhances lives and generates meaningful impact.'))) as any },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { title: 'BlueFive Capital', text: rich(para(text('BlueFive Capital is a global investment platform that today has $15 billion in AUM and targets opportunities in high-potential economies with the goal of transforming traditional financial models and fostering sustainable growth. Incorporated in Abu Dhabi Global Market and with offices in London, Manama, Abu Dhabi, Dubai, Muscat and Beijing, the firm offers private equity, real estate, infrastructure and financial products to private wealth, institutional and retail clients. For more information, please visit '), link('www.bluefivecapital.com', 'https://www.bluefivecapital.com', true), text('.'))) as any },
          ],
        },
      ],
    },
  })

  // No social posts: the "Follow us" section is not in design v9.2. The Social feed section and the Social posts list are
  // still in the admin, empty, for when the client wants the feed back.

  payload.logger.info('FAQs…')
  const faqs: [string, ReturnType<typeof rich>][] = [
    ['What robots does AD Robotics offer?', rich(para(text('We provide robotic services that bring together the robots, the software that runs them and the support that keeps them working. Our intelligent service robots are designed to operate safely and efficiently in human environments. Our product lines include humanoid robots, robodogs, and delivery robots.')))],
    ['What types of things can these robots do?', rich(
      para(text('Our robots take on work that asks too much of the people who do it, while the teams overseeing operations decide what happens next.')),
      bullets([
        ['Security:', ' Our robodog patrols large spaces and alerts security teams when something needs attention.'],
        ['Facility management:', ' Our robots inspect plant rooms to spot leaks, obstructions, and equipment issues early.'],
        ['Critical infrastructure:', ' Our robodog inspects industrial sites and other hazardous places that are difficult or dangerous for people to enter.'],
        ['Logistics:', ' Our delivery bot carries deliveries autonomously from a building’s lobby to the resident’s door, and our robots add consistency to repetitive workflows.'],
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
    ['In the lab', 'ban-team-lab.jpg', 'Engineers testing our robodog at a workbench in the lab'],
    ['At the bench', 'hero-banner.jpg', 'AD Robotics engineers working on our robodogs at the bench'],
    ['Delivery Bot workshop', 'ban-dbot-team.jpg', 'Engineers reviewing our delivery bot in the workshop'],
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
          { label: 'Our robots', href: '/#robots' },
          { label: 'One brain', href: '/#one-brain' },
          { label: 'Fleet orchestration', href: '/#fleet-orchestration' },
          { label: 'Robots as a service', href: '/#robots-as-a-service' },
          { label: 'Command and control', href: '/#command-control' },
        ] },
        { label: 'Company', links: [
          { label: 'About us', href: '/about' },
          { label: 'News', href: '/#news' },
          { label: 'Contact us', href: '/#contact' },
        ] },
        // no "Terms and conditions" link: there is no such page yet (client decision, 11 December 2026)
        { label: 'Legal', links: [
          { label: 'Privacy policy', href: '/privacy' },
        ] },
      ],
      office: 'Head office · Abu Dhabi, UAE',
      // LinkedIn only for now (design v9.2). The others when the client is ready: instagram.com/adrobotics_,
      // youtube.com/@ad_robotics, tiktok.com/@adrobotics, x.com/_adrobotics
      social: [{ network: 'linkedin', href: 'https://www.linkedin.com/company/adrobotics/' }],
      copyright: '© 2026 AD Robotics. All rights reserved.',
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      _status: 'published',
      title: 'Home',
      slug: 'home',
      meta: { title: 'AD Robotics · Robotics for real-world work' },
      layout: [
        {
          blockType: 'hero',
          headline: hl('Robotics for', 'real-world work', amberLine, { breakBeforeHighlight: true }),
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
          headline: hl('Put robots', 'to work', { shape: 'u3', colour: 'amber', width: 1.04, flatten: 0.3, y: 0.94, bold: 1.1 }),
          robotCards: robotIds,
          robots: { title: 'Our robots', description: '**Three robots, built for real work.**\n\nOur humanoid, robodog, and delivery bot are designed to do real work. Each takes on a different task, from site patrols and inspections to deliveries.' },
          // an empty line starts a paragraph, "- " a list row, **words** show in white, and a paragraph that is only
          // **words** is the product's headline (productText in Blocks.tsx)
          intelligenceLayer: {
            title: 'One brain',
            description: [
              '**One brain, any robot.**',
              'One shared intelligence fuels every robot form factor. Every robot’s interaction with the real world becomes ready-to-use data. That data trains new models in increasingly realistic environments. The result is new skills.',
              'These skills carry across every form factor. A skill learned on one robot can run on another. The robot body changes with the task it is engineered for. The brain grows more capable with every deployment.',
              'At the heart of every robot is a common core (robotic kernel). This core gives each robot the same foundation. Simple capabilities combine into complex behaviours, and behaviours into complex missions.',
              'The brain is built on three parts.',
              '- **Dataset Warehouse.** Real-world demonstrations and logs, organised into datasets.\n- **Agents Training Gym.** Models are trained in increasingly realistic environments.\n- **AI Model Library.** Physical, vision, and language models are trained and hosted in one place.',
            ].join('\n\n'),
          },
          fleetOrchestration: {
            title: 'Fleet orchestration',
            description: [
              '**Many robots, one fleet.**',
              'Our robots do not work in isolation. A powerful orchestration layer runs them as one fleet. It coordinates every robot across your sites.',
              'Orchestration works in two parts.',
              '- **Our software:** it gathers the data the fleet collects and prepares it for one brain. New and better skills are then deployed back to every robot.\n- **Physical AI:** this is the fleet deployed on real missions. Our robots interact with their environment using the models they already have. What they learn in the field flows back to one brain, where knowledge becomes better skills.',
              'Together, the two parts form a continuous loop, and the whole fleet keeps improving.',
            ].join('\n\n'),
          },
          robotsAsAService: {
            title: 'Robots as a service',
            description: [
              '**Our robots, no hardware to own.**',
              'You can deploy our robots on a robots-as-a-service based model, with no hardware to buy, own, or maintain. It all runs on our own platform, built to manage our robots for you.',
              'The platform brings different robots and connected devices into one system, so you do not have to run each one separately. It scales from a single robot to a full fleet as your needs change. Our platform fits cleanly into workflows your business already runs on.',
            ].join('\n\n'),
          },
          commandControl: { title: 'Command and control', description: '**Every mission, one control layer.**\n\nAs the robots operate on the ground, they stream live observations and alerts to one control layer. Your team monitors what the robots capture, chooses how to respond, and can run any mission remotely.' },
          ctaLabel: 'Tell us about your challenge',
        },
        {
          blockType: 'news',
          headline: { ...hl('News and', 'insights', { shape: 'e1', colour: 'sky' }), after: 'from AD Robotics' },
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
          videoStart: 6.04,
        },
        {
          blockType: 'textWithVideo',
          headline: hl('What we', 'do', { shape: 'u3', colour: 'sage', width: 1.5, flatten: 0.32, x: -0.08, y: 0.92, bold: 1.1 }),
          body: [
            'We design and engineer robots in three form factors, and the intelligence layer that connects them. Our humanoid, robodog, and delivery bot each do a different kind of work: tasks that are hazardous, repetitive, or physically demanding, carried out alongside the teams who use them.',
            'The intelligence layers are shared across all robots. They bring together what the robots capture, including observations, alerts, and operational data, so teams have a clearer view of what is happening on site. People can monitor operations and make more informed decisions.',
            "We want to help put the UAE at the forefront of robotics. By building homegrown capability in Abu Dhabi, we aim to serve markets well beyond the region. We were incubated by VentureOne, the venture-building arm of Abu Dhabi's Advanced Technology Research Council (ATRC). VentureOne turns research from the Technology Innovation Institute (TII) into commercial companies and products.",
            'AD Robotics is backed by General Catalyst, Human Capital, and BlueFive Capital.',
          ].join('\n\n'),
          videos: [await media('robot-robodog.mp4'), await media('robot-dbot.mp4')],
          videoPoster: await media('robot-films-poster.jpg'),
          videoStart: 2,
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

  await payload.create({
    collection: 'pages',
    data: {
      _status: 'published',
      title: 'Privacy policy',
      slug: 'privacy',
      meta: {
        title: 'Privacy policy · AD Robotics',
        description: 'How AD Robotics collects, uses and protects information on this website.',
      },
      layout: [
        {
          blockType: 'legal',
          headline: hl('Privacy', 'policy', { shape: 'u3', colour: 'sky', width: 1.06, flatten: 0.32, y: 0.92, bold: 1.1 }),
          dateLine: 'Last updated: December 2026',
          // the designer's text (design v9.2), modelled on the ATRC website's policy; for the client's legal review
          content: rich(
            para(text('Your privacy matters to us. This policy explains how AD Robotics (“AD Robotics”, “we”, “us”) collects, uses and protects information when you visit this website and any other sites we own and operate.')),
            h2('Information we collect'),
            para(text('We only ask for personal information when we need it to respond to you or provide a service. We collect it fairly and lawfully, with your knowledge and consent, and we tell you why we are collecting it and how it will be used.')),
            para(text('When you send us an enquiry through the contact form, we collect the details you choose to give us: your name, your company email address and your message.')),
            h2('Log data'),
            para(text('Like most websites, our servers record information that your browser sends when you visit. This may include your IP address, browser type and version, the pages you visit, the date and time of your visit, the time spent on each page and other usage statistics.')),
            h2('Cookies'),
            para(text('We use cookies, including persistent cookies, to remember your preferences, help you move around the site and understand how it is used so we can improve it. You can set your browser to refuse cookies, although some parts of the site may not work as intended.')),
            h2('How we use your information'),
            list([
              'To reply to your enquiry and arrange demos or meetings you ask for.',
              'To operate, maintain and improve this website.',
              'To keep the website secure and prevent misuse.',
            ]),
            h2('Sharing your information'),
            para(text('We do not sell your personal information. We do not share personally identifying information publicly or with third parties, except where we are required to by law.')),
            h2('How long we keep it'),
            para(text('We keep personal information only for as long as we need it to respond to your request or provide the service you asked for.')),
            h2('How we protect it'),
            para(text('We protect the information we hold with commercially acceptable means to prevent loss and theft, as well as unauthorised access, disclosure, copying, use or modification.')),
            h2('Links to other websites'),
            para(text('Our website links to sites we do not operate, such as our social media channels and our careers page. We have no control over the content and practices of those sites and cannot accept responsibility or liability for their privacy policies.')),
            h2('Your choices'),
            para(text('You are free to decline a request for personal information, in which case we may not be able to provide some of the services you ask for. You can ask us to access, correct or delete the information you have shared with us at any time.')),
            h2('Changes to this policy'),
            para(text('We may update this policy from time to time. The date at the top of this page shows when it was last changed. Continued use of our website will be regarded as acceptance of our practices around privacy and personal information.')),
            h2('Contact us'),
            para(text('If you have any questions about how we handle personal information, '), link('get in touch with our team', '/#contact'), text('.')),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ) as any,
        },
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
