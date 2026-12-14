import { NextResponse, type NextRequest } from 'next/server'
import { ACCESS_COOKIE, ACCESS_DAYS, ACCESS_PATH, accessPage, accessToken, safeNext, sameText, sitePassword } from '@/lib/sitePassword'

/**
 * Two jobs, in this order.
 *
 * 1. The site password (Staging). Where SITE_PASSWORD is set, nothing is shown (pages, the admin, the API) until the
 *    visitor has entered it; see src/lib/sitePassword.ts. Without the variable this part does nothing.
 *
 * 2. The admin opens in the dark theme for anyone who has not chosen one. Payload has no setting for a default:
 *    without its theme cookie it follows the computer's own light or dark setting. So a first visit to the admin is
 *    given the cookie, set to dark, on the request (so the very first screen is already dark) and on the response (so
 *    it stays). Choosing Light or Dark on the Account screen overwrites it. The cookie's name is Payload's
 *    (`payload-theme`).
 */
const THEME_COOKIE = 'payload-theme'

const page = (next: string, wrong = false) =>
  new NextResponse(accessPage(next, wrong), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  })

async function askForPassword(request: NextRequest, password: string): Promise<NextResponse | null> {
  const { pathname, search } = request.nextUrl
  const token = await accessToken(password)

  if (pathname === ACCESS_PATH) {
    if (request.method !== 'POST') return NextResponse.redirect(new URL('/', request.url), 303)
    const form = await request.formData().catch(() => null)
    const next = safeNext(form ? String(form.get('next') || '') : '')
    const given = form ? String(form.get('password') || '').trim() : ''
    if (!sameText(await accessToken(given), token)) {
      await new Promise((done) => setTimeout(done, 600)) // slows down guessing
      return page(next, true)
    }
    const response = NextResponse.redirect(new URL(next, request.url), 303)
    response.cookies.set(ACCESS_COOKIE, token, {
      path: '/',
      maxAge: 60 * 60 * 24 * ACCESS_DAYS,
      httpOnly: true,
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
    })
    return response
  }

  if (sameText(request.cookies.get(ACCESS_COOKIE)?.value || '', token)) return null
  return page(safeNext(pathname + search))
}

export async function proxy(request: NextRequest) {
  const password = sitePassword()
  if (password) {
    const stop = await askForPassword(request, password)
    if (stop) return stop
  }

  if (!request.nextUrl.pathname.startsWith('/admin') || request.cookies.has(THEME_COOKIE)) return NextResponse.next()
  request.cookies.set(THEME_COOKIE, 'dark')
  const response = NextResponse.next({ request: { headers: request.headers } })
  response.cookies.set(THEME_COOKIE, 'dark', { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  return response
}

/**
 * Everything except the site's own static files (/assets, /_next/static, /_next/image and the tab icons), which stay
 * out so they are served straight from the CDN on Production. With the password on, those files can still be fetched
 * by someone who knows their exact address; the pages, the admin and the API cannot.
 */
export const config = { matcher: ['/((?!assets/|_next/static|_next/image|favicon|icon|apple-icon).*)'] }
