import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Solutions } from './collections/Solutions'
import { Robots } from './collections/Robots'
import { News } from './collections/News'
import { SocialPosts } from './collections/SocialPosts'
import { FAQs } from './collections/FAQs'
import { TeamMembers } from './collections/TeamMembers'
import { ContactSubmissions } from './collections/ContactSubmissions'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { EnquirySettings } from './globals/EnquirySettings'
import { graphEmailAdapter } from './email/graph'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    // AD Robotics branding in place of Payload's: the brand's logo, emblem and tab icon. Each person chooses light,
    // dark or automatic on their Account screen. Colours for both, and the typeface, are in src/app/(payload)/custom.scss.
    theme: 'all',
    meta: {
      titleSuffix: '· AD Robotics',
      description: 'The AD Robotics website admin.',
      icons: [
        { rel: 'icon', type: 'image/png', url: '/brand/favicon.png' },
        { rel: 'apple-touch-icon', type: 'image/png', url: '/brand/apple-touch-icon.png' },
      ],
    },
    // Live preview: the page beside its editor, updated each time the editor saves a draft or publishes (src/components/LivePreviewListener.tsx).
    livePreview: {
      collections: ['pages'],
      // the preview address shows the latest draft and only answers signed-in editors (src/app/(frontend)/preview)
      url: ({ data }) => `/preview/${data?.slug || 'home'}`,
      breakpoints: [
        { label: 'Phone', name: 'phone', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
        { label: 'Laptop', name: 'laptop', width: 1440, height: 900 },
      ],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
      // the documentation (docs/, served at /docs) is one click away for editors
      afterNavLinks: ['/components/admin/HelpLink#HelpLink'],
      // the home screen after signing in: three short groups of link boxes (the website, its content, the settings)
      views: { dashboard: { Component: '/components/admin/Dashboard#Dashboard' } },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Pages, Solutions, Robots, News, SocialPosts, FAQs, TeamMembers, ContactSubmissions, Media, Users],
  globals: [Header, Footer, EnquirySettings],
  email: graphEmailAdapter(),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  // SQLite everywhere. In development it is the local file in DATABASE_URL (adr.db), and Payload updates its
  // structure automatically. In production (Vercel) it is Turso, hosted SQLite, through TURSO_DATABASE_URL and
  // TURSO_AUTH_TOKEN; there the structure only ever changes through the migrations in src/migrations.
  db: sqliteAdapter({
    client: {
      url: process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || '',
      authToken: process.env.TURSO_AUTH_TOKEN,
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    push: !process.env.TURSO_DATABASE_URL && process.env.NODE_ENV !== 'production',
  }),
  sharp,
  plugins: [
    // Uploads. In development they are files in ./media. On Vercel nothing written to disk is kept, so once
    // BLOB_READ_WRITE_TOKEN is set (connect a Vercel Blob store to the project) photos and videos go to Vercel Blob.
    // Videos are bigger than Vercel's 4.5 MB request limit, so the browser uploads straight to Blob (clientUploads).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // the adapter adds a column to media; keep it in the structure even when the adapter is off (local
      // development), so the local and production databases, and the migrations, always match
      alwaysInsertFields: true,
      // the files are public site media, so pages link to them on Blob directly rather than through a Vercel function
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
