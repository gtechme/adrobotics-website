import React from 'react'

/** A link to the documentation, at the bottom of the admin menu. It opens the user guide in a new tab. */
export function HelpLink() {
  return (
    <a
      href="/docs/user-guide/getting-started"
      target="_blank"
      rel="noopener"
      className="nav__link adr-help-link"
      style={{ marginTop: 'calc(var(--base) * 1.5)', paddingTop: 'calc(var(--base) * 0.75)', borderTop: '1px solid var(--theme-elevation-150)' }}
    >
      <span className="nav__link-label">Help and documentation</span>
    </a>
  )
}
