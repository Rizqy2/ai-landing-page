import type { Metadata, Viewport } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ai-landing-page',
    template: `%s | ai-landing-page`,
  },
  description: 'Landing page for AI startup with pricing and waitlist',
  keywords: ['Hero section with introduction to AI startup', 'Pricing section with different plans', 'Waitlist section for users to sign up', 'About section with information about the startup'],
  authors: [{ name: 'ai-landing-page Team' }],
  creator: 'ai-landing-page',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    url: siteUrl,
    siteName: 'ai-landing-page',
    title: 'ai-landing-page',
    description: 'Landing page for AI startup with pricing and waitlist',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'ai-landing-page' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ai-landing-page',
    description: 'Landing page for AI startup with pricing and waitlist',
    images: ['/opengraph-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  manifest: '/manifest.json',
}
