import React from 'react'
import { partial, payloadClient } from '@/lib/site'
import { LOADER_GATE } from './PageView'

const LOGO = '/assets/media/image-02-04c23deb85.png'

/**
 * The coming soon page: the home hero's stage (clean background, robot hand, human hand) with its own words and nothing
 * to navigate to. The hands keep reaching for each other and never quite touch (end of brand.css, "coming soon").
 * It reuses the hero's markup and ids on purpose, so the loader, the entrance and the light field in site.js all apply.
 */
export async function ComingSoon() {
  let copyright = ''
  try {
    copyright = (await (await payloadClient()).findGlobal({ slug: 'footer', depth: 0 })).copyright || ''
  } catch {
    // the page must still show if the database cannot be reached
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LOADER_GATE }} />
      <div dangerouslySetInnerHTML={{ __html: partial('loader.html') }} style={{ display: 'contents' }} />
      <div id="app">
        <span className="brand" id="brand">
          <img src={LOGO} alt="AD Robotics" />
        </span>
        <main id="top">
          <section className="hero2" id="hero" aria-label="AD Robotics, coming soon">
            <div className="h-img">
              <div className="h-frame" id="hFrame">
                <img className="h-plate" src="/assets/media/hero-plate.webp" alt="A robotic hand reaching toward a human hand" fetchPriority="high" />
                <img className="h-hand h-robot" src="/assets/media/hero-robot.webp" alt="" style={{ left: '-20%', top: '26.89%', width: '64.808%', height: '32.372%' }} />
                <img className="h-hand h-human" src="/assets/media/hero-human.webp" alt="" style={{ left: '59.615%', top: '45.47%', width: '60.385%', height: '24.582%' }} />
              </div>
            </div>
            <div className="shade" aria-hidden="true"></div>
            <canvas id="fx" aria-hidden="true"></canvas>
            <svg className="grain" aria-hidden="true">
              <filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"></feTurbulence></filter>
              <rect width="100%" height="100%" filter="url(#grainF)"></rect>
            </svg>
            <div className="content">
              <h1 className="hl">
                <span className="ln" id="l1">
                  <span className="w"><span className="wi">Coming</span></span>
                </span>{' '}
                <span className="ln" id="l2">
                  <span className="w"><span className="wi eiko" data-hl="u1" data-hl-c="amber">soon</span></span>
                </span>
              </h1>
              <div className="side" id="side">
                <p id="para">AD Robotics provides robotic services for work that asks too much of the people who do it.</p>
                <p className="cs-status"><i aria-hidden="true"></i>Our new website is on its way</p>
              </div>
            </div>
            {copyright && <p className="cs-foot">{copyright}</p>}
          </section>
        </main>
      </div>
    </>
  )
}
