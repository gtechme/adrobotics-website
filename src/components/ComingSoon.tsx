import React from 'react'

/** Bump when coming-soon.css or its image changes, so browsers fetch the new one. */
const V = '20261201d'

const STARS: [top: number, left: number, size: number, delay: number][] = [
  [12, 18, 2, 0],
  [22, 78, 3, 1.2],
  [34, 42, 2, 2.4],
  [48, 88, 2, 0.6],
  [58, 8, 3, 3.1],
  [68, 62, 2, 1.8],
  [76, 28, 2, 2.9],
  [82, 72, 3, 0.9],
  [18, 52, 2, 3.6],
  [42, 22, 2, 2.1],
  [88, 48, 2, 1.5],
  [8, 88, 2, 2.7],
]

/**
 * The document for the coming soon page. It stands alone: the site's stylesheets and scripts are not loaded,
 * so nothing here depends on the header, the loader or site.js.
 */
export function ComingSoonDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/brand/favicon.png" />
        <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png" />
        <link rel="preload" as="image" href={`/assets/media/coming-soon-earth.jpg?v=${V}`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap" />
        <link rel="stylesheet" href={`/assets/css/coming-soon.css?v=${V}`} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

/**
 * The coming soon page: a copy of the holding page that was on adrobotics.com before this project took the domain over
 * (the earth at night, the name, "Coming soon"). Styles are in public/assets/css/coming-soon.css.
 */
export function ComingSoon() {
  return (
    <main className="cs-main">
      <div className="cs-earth" aria-hidden="true">
        <img src={`/assets/media/coming-soon-earth.jpg?v=${V}`} alt="" loading="eager" decoding="async" />
      </div>
      <div className="cs-layer" aria-hidden="true">
        {STARS.map(([top, left, size, delay], i) => (
          <span
            className="cs-star"
            key={i}
            style={{ top: `${top}%`, left: `${left}%`, width: size, height: size, animationDelay: `${delay}s` }}
          ></span>
        ))}
      </div>
      <div className="cs-layer" aria-hidden="true">
        <span className="cs-shoot cs-shoot-1"></span>
        <span className="cs-shoot cs-shoot-2"></span>
      </div>
      <div className="cs-content">
        <div className="cs-pool" aria-hidden="true"></div>
        <h1 className="cs-title">
          <span>AD Robotics</span>
        </h1>
        <p className="cs-soon">
          <i aria-hidden="true"></i>
          Coming Soon
          <i aria-hidden="true"></i>
        </p>
      </div>
    </main>
  )
}
