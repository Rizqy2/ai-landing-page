import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'ai-landing-page'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          color: 'white',
          padding: '60px',
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800, textAlign: 'center', marginBottom: 24 }}>
          ai-landing-page
        </div>
        <div style={{ fontSize: 32, opacity: 0.9, textAlign: 'center', maxWidth: 800 }}>
          Landing page for AI startup with pricing and waitlist
        </div>
      </div>
    ),
    { ...size }
  )
}
