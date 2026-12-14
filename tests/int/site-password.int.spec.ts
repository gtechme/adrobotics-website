import { describe, expect, it } from 'vitest'
import { ACCESS_PATH, accessPage, accessToken, safeNext, sameText } from '@/lib/sitePassword'

describe('the Staging password', () => {
  it('keeps a hash in the cookie, not the password, and a new password gives a new hash', async () => {
    const a = await accessToken('first')
    expect(a).toMatch(/^[0-9a-f]{64}$/)
    expect(a).not.toContain('first')
    expect(await accessToken('first')).toBe(a)
    expect(await accessToken('second')).not.toBe(a)
  })

  it('compares texts exactly', () => {
    expect(sameText('abc', 'abc')).toBe(true)
    expect(sameText('abc', 'abd')).toBe(false)
    expect(sameText('abc', 'abcd')).toBe(false)
    expect(sameText('', 'abc')).toBe(false)
  })

  it('only sends the visitor on to a page of this site', () => {
    expect(safeNext('/about?x=1')).toBe('/about?x=1')
    expect(safeNext('/admin/collections/pages')).toBe('/admin/collections/pages')
    expect(safeNext('https://example.com')).toBe('/')
    expect(safeNext('//example.com')).toBe('/')
    expect(safeNext('/\\example.com')).toBe('/')
    expect(safeNext(ACCESS_PATH)).toBe('/')
    expect(safeNext('')).toBe('/')
    expect(safeNext(null)).toBe('/')
  })

  it('writes the address into the page safely', () => {
    const html = accessPage('/news?a="><script>x</script>', true)
    expect(html).not.toContain('<script>x')
    expect(html).toContain('That password is not right')
    expect(accessPage('/')).not.toContain('That password is not right')
  })
})
