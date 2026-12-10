import type { ContactSubmission } from '@/payload-types'
import { headerPng, inkPng } from './images'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Brand colours (docs/developer/frontend.md). Emails cannot load the site's stylesheet or fonts, so everything is
// written inline, laid out with tables (Outlook), and Inter falls back to Arial.
const INK = '#000000'
const GRAPHITE = '#141112'
const CLOUD = '#FFFEFA'
const SKY = '#86AAC3'
const PAGE = '#F3F3F3' // around the email: a neutral light grey, so the light panel has an edge
const LABEL = '#6E6B68' // small labels on the light panel
const LINE = '#E3E0DA'
const FONT = "Inter,Arial,Helvetica,sans-serif"

// The black bands are pictures, carried inside the email as inline attachments. Two reasons: they show without the
// reader's mail app loading anything from the site, and mail apps in dark mode (the Gmail app above all) recolour an
// email's backgrounds and text but never its pictures, so the bands stay black and the name stays readable.
const HEADER_CID = 'adr-header'
const INK_CID = 'adr-ink'

/**
 * The notification the client's team receives for one enquiry: a black header and footer in the site's look, and a
 * light panel between them for the details, which is easier to read in a mail app than a fully dark email.
 */
export function enquiryEmail(doc: ContactSubmission) {
  const when = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Dubai' }).format(new Date(doc.createdAt))
  const rows: [string, string][] = [
    ['Name', doc.name],
    ['Company email', doc.email],
    ...(doc.message ? ([['Message', doc.message]] as [string, string][]) : []),
    ['Received', `${when} (Abu Dhabi time)`],
  ]
  const text =
    'A new enquiry was sent from the AD Robotics website.\n\n' +
    rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nReply to this email to answer ${doc.name} directly.\n`

  const value = (k: string, v: string) =>
    k === 'Company email'
      ? `<a href="mailto:${esc(v)}" style="color:${GRAPHITE};text-decoration:underline">${esc(v)}</a>`
      : esc(v).replace(/\n/g, '<br>') // the message keeps its line breaks; everything else is one line
  const detail = rows
    .map(
      ([k, v]) =>
        `<tr>` +
        `<td valign="top" style="padding:14px 20px 14px 0;border-top:1px solid ${LINE};font-family:${FONT};font-size:13px;line-height:22px;color:${LABEL};white-space:nowrap">${esc(k)}</td>` +
        `<td valign="top" style="padding:14px 0;border-top:1px solid ${LINE};font-family:${FONT};font-size:16px;line-height:22px;color:${GRAPHITE}">${value(k, v)}</td>` +
        `</tr>`,
    )
    .join('')

  const html =
    // the email says it is a light design, which some mail apps respect in dark mode
    `<html><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head><body style="margin:0;padding:0">` +
    `<div style="margin:0;padding:0;background:${PAGE}">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAGE}" style="background:${PAGE}"><tr><td align="center" style="padding:32px 16px">` +
    `<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px">` +
    // black header: one picture of the emblem and the name
    `<tr><td bgcolor="${INK}" style="background:${INK};border-bottom:2px solid ${SKY};font-size:0;line-height:0">` +
    `<img src="cid:${HEADER_CID}" width="560" alt="AD Robotics" style="display:block;width:100%;max-width:560px;height:auto;border:0">` +
    `</td></tr>` +
    // light panel: the enquiry
    `<tr><td bgcolor="${CLOUD}" style="background:${CLOUD};padding:32px">` +
    `<p style="margin:0 0 6px;font-family:${FONT};font-size:13px;line-height:20px;color:${LABEL}">Website enquiry</p>` +
    `<h1 style="margin:0 0 24px;font-family:${FONT};font-size:26px;line-height:32px;font-weight:300;color:${INK}">${esc(doc.name)} sent an enquiry</h1>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:1px solid ${LINE}">${detail}</table>` +
    `<p style="margin:24px 0 0;font-family:${FONT};font-size:15px;line-height:23px;color:${GRAPHITE}">Reply to this email to answer ${esc(doc.name)} directly.</p>` +
    `</td></tr>` +
    // black band under the panel, then the small print on the surround
    `<tr><td bgcolor="${INK}" style="background:${INK};font-size:0;line-height:0"><img src="cid:${INK_CID}" width="560" height="14" alt="" style="display:block;width:100%;max-width:560px;height:14px;border:0"></td></tr>` +
    `<tr><td style="padding:16px 4px 0;font-family:${FONT};font-size:12px;line-height:18px;color:${LABEL}">Sent by the AD Robotics website when a visitor submits the contact form.</td></tr>` +
    `</table></td></tr></table></div>` +
    `</body></html>`

  const attachments = [
    { filename: 'ad-robotics.png', content: headerPng, encoding: 'base64', contentType: 'image/png', cid: HEADER_CID },
    { filename: 'band.png', content: inkPng, encoding: 'base64', contentType: 'image/png', cid: INK_CID },
  ]
  return { text, html, attachments }
}
