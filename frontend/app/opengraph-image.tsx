import { ImageResponse } from 'next/og'

export const alt = 'Gitano · Mago en Colombia'
export const size = { width: 1200, height: 630 }

export default function Image() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 70, background: '#121212', color: '#f5f5f3' }}>
    <span style={{ color: '#d2b77e', fontSize: 36, letterSpacing: 6 }}>MAGIA EN COLOMBIA</span>
    <span style={{ fontSize: 235, letterSpacing: -18 }}>GITANO</span>
  </div>, size)
}
