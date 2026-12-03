import React from 'react'

/** The AD Robotics logo on the admin's sign-in screens (replaces the Payload logo). The artwork is white; in the light theme custom.scss turns it dark (.adr-art). */
export function Logo() {
  return <img src="/assets/media/image-02-04c23deb85.png" alt="AD Robotics" className="adr-art" width={300} height={150} style={{ width: 'min(300px, 70vw)', height: 'auto', display: 'block' }} />
}
