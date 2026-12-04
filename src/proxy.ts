import { NextResponse, type NextRequest } from 'next/server'

/**
 * The admin opens in the dark theme for anyone who has not chosen one. Payload has no setting for a default: without
 * its theme cookie it follows the computer's own light or dark setting. So a first visit to the admin is given the
 * cookie, set to dark, on the request (so the very first screen is already dark) and on the response (so it stays).
 * Choosing Light or Dark on the Account screen overwrites it. The cookie's name is Payload's (`payload-theme`).
 */
const THEME_COOKIE = 'payload-theme'

export function proxy(request: NextRequest) {
  if (request.cookies.has(THEME_COOKIE)) return NextResponse.next()
  request.cookies.set(THEME_COOKIE, 'dark')
  const response = NextResponse.next({ request: { headers: request.headers } })
  response.cookies.set(THEME_COOKIE, 'dark', { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  return response
}

export const config = { matcher: ['/admin/:path*'] }
