import type { ContactSubmission } from '@/payload-types'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The notification the client's team receives for one enquiry. Plain and readable in any mail app. */
export function enquiryEmail(doc: ContactSubmission, adminUrl: string) {
  const when = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Dubai' }).format(new Date(doc.createdAt))
  const rows: [string, string][] = [
    ['Name', doc.name],
    ['Company email', doc.email],
    ['Received', `${when} (Abu Dhabi time)`],
  ]
  const text =
    'A new enquiry was sent from the AD Robotics website.\n\n' +
    rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nReply to this email to answer ${doc.name} directly.\nOpen it in the website admin: ${adminUrl}\n`
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#141112">` +
    `<p>A new enquiry was sent from the AD Robotics website.</p>` +
    `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0">${esc(v)}</td></tr>`).join('') +
    `</table>` +
    `<p>Reply to this email to answer ${esc(doc.name)} directly.</p>` +
    `<p><a href="${esc(adminUrl)}">Open it in the website admin</a></p>` +
    `</div>`
  return { text, html }
}
