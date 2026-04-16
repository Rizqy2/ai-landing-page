```typescript
export const metadata = generateMetadata({
  title: 'AI Landing Page - Home',
  description: 'Landing page for AI startup with pricing and waitlist',
  openGraph: {
    title: 'AI Landing Page',
    description: 'Landing page for AI startup with pricing and waitlist',
    url: 'https://ai-landing-page.com',
    siteName: 'AI Landing Page',
    type: 'website',
    images: [
      {
        url: 'https://ai-landing-page.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AI Landing Page OG Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ai_landing_page',
    title: 'AI Landing Page',
    description: 'Landing page for AI startup with pricing and waitlist',
    images: ['https://ai-landing-page.com/og-image.png'],
  },
});
```