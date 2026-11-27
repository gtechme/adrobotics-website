import React from 'react'

/** The AD Robotics emblem at the top of the admin (replaces the Payload icon). Payload gives it a small square box, so it fills that box. */
export function Icon() {
  return <img src="/brand/emblem.png" alt="AD Robotics" width={18} height={18} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
}
