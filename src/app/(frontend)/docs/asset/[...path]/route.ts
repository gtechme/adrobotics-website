import fs from 'fs'
import { docAsset } from '@/lib/docs'
import { previewUser } from '@/lib/pages'

export const dynamic = 'force-dynamic'

/** Screenshots and other images used by the documentation, behind the same sign-in as the pages. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!(await previewUser())) return new Response('Not found', { status: 404 })
  const asset = docAsset((await params).path)
  if (!asset) return new Response('Not found', { status: 404 })
  return new Response(new Uint8Array(fs.readFileSync(asset.file)), {
    headers: { 'Content-Type': asset.type, 'Cache-Control': 'private, max-age=300' },
  })
}
