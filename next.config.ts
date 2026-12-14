import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // src/proxy.ts now sees every request (the Staging password). Next.js keeps at most 10 MB of a request that passes
  // through the proxy, which would cut a video uploaded in the admin on a computer without Blob storage (local
  // development; on Vercel the browser uploads straight to Blob). Raise the limit well above any site video.
  experimental: { proxyClientMaxBodySize: '300mb' },
  // The documentation pages read the Markdown and screenshots in docs/ at request time, and the site reads the
  // fixed markup in src/partials. Make sure both folders are shipped with the server code.
  outputFileTracingIncludes: {
    '/docs/**': ['./docs/**/*'],
    '/**': ['./src/partials/**/*'],
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  // Keep search engines off everything that is not the real site: every Staging address (Vercel calls any
  // environment other than Production "preview"), and Production's own vercel.app addresses, which are public
  // since Vercel sign-in was switched off for the project.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
    const vercelEnv = process.env.VERCEL_ENV
    if (vercelEnv && vercelEnv !== 'production') return [{ source: '/:path*', headers: noindex }]
    return [{ source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: noindex }]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
